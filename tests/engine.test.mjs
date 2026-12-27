import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { initialState, validateInput, validateState, advanceState, stateHash, citizenAt } from '../src/engine.mjs';
import { aggregatePrivateVotes } from '../src/ingest.mjs';
const json=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
const fixture=name=>json('./engine-fixtures/'+name+'.json');
const genesis=()=>initialState(json('../episodes/0001/input.json'));
const clone=structuredClone;
const next=(s,patch={})=>({
  schemaVersion:1,episode:s.episode+1,mode:s.mode==='live'?'live':'fixture',previousEpisode:s.episode,
  cutoff:'2026-12-28T18:00:00+03:30',previousStateHash:stateHash(s),
  metrics:{followers:10,likes:0,shares:null,reposts:null,saves:null},
  vote:{method:'comments',counts:Object.fromEntries(s.nextChoices.map(x=>[x,0]))},
  evidence:s.mode==='live'?{source:'manual-owner-verified',observedAt:'2026-12-28T18:10:00+03:30'}:null,
  ...patch
});
test('checked initial state makes no observed follower, vote or like claims',()=>{
  const s=genesis();
  assert.deepEqual(s,json('../state/world.json'));
  assert.equal(s.metrics.followers,null);
  assert.equal(s.population.active,null);
  assert.equal(s.energyProvisional,true);
  assert.equal(s.lastTransition,null);
  assert.deepEqual(s.nextChoices,['room','outside']);
  assert.doesNotThrow(()=>validateState(s));
});
test('initial cannot imply real metrics, including zero',()=>{
  const input=json('../episodes/0001/input.json');
  input.metrics.followers=0;
  assert.throws(()=>validateInput(input),/must not claim/);
});
test('room and outside yield distinct immutable outcomes, inventory and future choices',()=>{
  const s=genesis(), original=clone(s), a=advanceState(s,fixture('room')), b=advanceState(s,fixture('outside'));
  assert.deepEqual(s,original);
  assert.equal(a.world.action,'room-arranged');
  assert.equal(b.world.action,'neighborhood-explored');
  assert.notDeepEqual(a.world,b.world);
  assert.deepEqual(a.nextChoices,['repair','neighbor']);
  assert.deepEqual(b.nextChoices,['cafe','park']);
  assert.equal(a.lastTransition.reason,'majority');
  assert.equal(b.lastTransition.winner,'outside');
});
test('tie and no votes follow published default, with separate explanations',()=>{
  const a=advanceState(genesis(),fixture('tie')), b=advanceState(genesis(),fixture('novotes'));
  assert.equal(a.lastTransition.winner,'room');
  assert.equal(a.lastTransition.reason,'default-tie');
  assert.equal(b.lastTransition.reason,'default-no-votes');
  assert.equal(b.lastTransition.total,0);
});
test('missing vote tally is unknown, not zero or fabricated consensus',()=>{
  const input=fixture('room'); input.vote=null;
  const s=advanceState(genesis(),input);
  assert.equal(s.lastTransition.reason,'default-missing-vote-data');
  assert.equal(s.lastTransition.total,null);
  assert.equal(s.lastTransition.counts,null);
  assert.equal(s.lastTransition.winner,'room');
});
test('exact replay is deterministic and idempotent',()=>{
  const input=fixture('outside'), a=advanceState(genesis(),input), b=advanceState(genesis(),input);
  assert.deepEqual(a,b);assert.equal(stateHash(a),stateHash(b));
  assert.deepEqual(a,advanceState(a,input));
  assert.throws(()=>advanceState(a,fixture('room')),/Conflicting replay/);
});
test('previous digest, episode order and cutoff are enforced',()=>{
  const s=genesis(), input=fixture('room');
  assert.throws(()=>advanceState(s,{...input,previousStateHash:'0'.repeat(64)}),/hash mismatch/);
  assert.throws(()=>advanceState(s,{...input,episode:3,previousEpisode:2}),/next episode/);
  const prior=advanceState(s,input);
  assert.throws(()=>advanceState(prior,next(prior,{cutoff:input.cutoff})),/Cutoff must move forward/);
});
test('negative follower delta tracks actual active count while preserving slots and unlocks',()=>{
  const a=advanceState(genesis(),fixture('room')), b=advanceState(a,next(a)), c=advanceState(b,next(b,{cutoff:'2026-12-29T18:00:00+03:30',metrics:{...b.metrics,followers:null,likes:null}}));
  assert.equal(a.population.active,30);
  assert.deepEqual(a.world.unlocks,[10,25]);
  assert.equal(b.population.active,10); assert.equal(b.population.highWater,30);
  assert.deepEqual(b.world.unlocks,[10,25]);
  assert.equal(c.population.active,null); assert.equal(c.population.highWater,30);
  assert.equal(c.energyProvisional,true);
  const x=citizenAt(a,11),y=citizenAt(b,11),z=citizenAt(c,11);
  assert.equal(x.id,y.id); assert.deepEqual(x.traits,y.traits);
  assert.equal(x.active,true);assert.equal(y.active,false);assert.equal(z.active,null);
  assert.throws(()=>citizenAt(a,31),/outside/);
});
test('population scales to 30,000 without embedding individual slots or real identifiers',()=>{
  const input=fixture('room'); input.metrics.followers=30000;
  const s=advanceState(genesis(),input);
  assert.ok(JSON.stringify(s).length<2500);
  assert.equal(citizenAt(s,30000).id,'citizen-030000');
  assert.equal(s.world.unlocks.at(-1),30000);
});
test('like energy thresholds and delayed data',()=>{
  for (const [likes,want] of [[null,0],[0,0],[9,0],[10,1],[24,1],[25,2],[49,2],[50,3],[1000,3]]) {
    const input=fixture('room');input.metrics.likes=likes;
    const s=advanceState(genesis(),input);
    assert.equal(s.energy,want);assert.equal(s.energyProvisional,likes===null);
  }
});
test('schema forbids raw IDs, extra fields, invalid counts, mixed poll sources and bad dates',()=>{
  const input=fixture('room');
  for (const patch of [
    {usernames:['no']},{metrics:{...input.metrics,followers:-1}},{metrics:{...input.metrics,likes:1.5}},
    {vote:{method:'mixed',counts:input.vote.counts}},{vote:{method:'comments',counts:input.vote.counts,records:[]}},
    {cutoff:'2026-02-31T12:00:00+03:30'},{cutoff:'2026-12-27T18:00:00'},{cutoff:'2026-12-27T24:00:00Z'},
    {vote:{method:'comments',counts:{room:3,park:4}}}
  ]) assert.throws(()=>advanceState(genesis(),{...input,...patch}));
});
test('live input requires explicit manual verification, and fixture cannot advance a live branch',()=>{
  const input=fixture('room');
  assert.throws(()=>advanceState(genesis(),{...input,mode:'live'}),/evidence/);
  const live={...input,mode:'live',evidence:{source:'manual-owner-verified',observedAt:'2026-12-27T18:05:00+03:30'}};
  assert.throws(()=>advanceState(genesis(),{...live,vote:null}),/requires verified vote counts/);
  const real=advanceState(genesis(),live), demo=advanceState(genesis(),input);
  assert.equal(real.mode,'live');
  assert.throws(()=>advanceState(real,next(real,{mode:'fixture',evidence:null})),/Fixture input/);
  assert.throws(()=>advanceState(demo,next(demo,{mode:'live',evidence:{source:'manual-owner-verified',observedAt:'2026-12-28T18:05:00+03:30'}})),/Fixture state/);
  assert.throws(()=>advanceState(genesis(),{...live,evidence:{source:'manual-owner-verified',observedAt:'2026-12-27T17:59:00+03:30'}}),/predate/);
});
test('private dedupe chooses only final valid vote, rejects late and ambiguous, omits private keys',()=>{
  const key=x=>createHash('sha256').update('synthetic-'+x).digest('hex');
  const record=(who,choice,time)=>({voterKey:key(who),choice,timestamp:time});
  const t=(hour,min)=>'2026-12-27T'+hour+':'+min+':00+03:30';
  const records=[
    record('a','room',t('17','10')),record('a','outside',t('17','20')),record('a','outside',t('17','20')),
    record('a','room',t('18','01')),record('a','invalid',t('17','30')),
    record('b','room',t('17','35')),record('b','outside',t('17','35')),
    record('c','room',t('17','50')),record('c','outside',t('16','30')),
    record('d','outside','2026-02-31T17:00:00+03:30'),{choice:'room',timestamp:t('17','59'),voterKey:'not-hashed'}
  ];
  const opts={choices:['room','outside'],cutoff:t('18','00'),openedAt:t('17','00')};
  const out=aggregatePrivateVotes(records,opts);
  assert.deepEqual(out.vote.counts,{room:1,outside:1});
  assert.equal(out.diagnostics.duplicates,3); assert.equal(out.diagnostics.ambiguous,1);
  assert.equal(out.diagnostics.late,1); assert.equal(out.diagnostics.beforeOpen,1);
  assert.equal(out.diagnostics.invalid,3);
  assert.equal(JSON.stringify(out).includes(key('a')),false);
  assert.deepEqual(out,aggregatePrivateVotes([...records].reverse(),opts));
});
test('forged genesis and inconsistent transition state are rejected',()=>{
  const fake=genesis(); fake.metrics.followers=12; fake.population={active:12,highWater:12}; fake.world.unlocks=[10];
  assert.throws(()=>validateState(fake),/genesis/);
  const a=advanceState(genesis(),fixture('outside')); a.world.location='apartment';
  assert.throws(()=>validateState(a),/applied choice/);
  const b=advanceState(genesis(),fixture('outside')); b.lastTransition.winner='room';
  assert.throws(()=>validateState(b),/Winner or vote reason/);
});
test('state hash is canonical across JSON key order',()=>{
  assert.equal(stateHash({b:[1,2],a:0}),stateHash({a:0,b:[1,2]}));
});
