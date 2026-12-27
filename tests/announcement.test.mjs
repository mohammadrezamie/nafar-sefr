import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {initialState,validateAnnouncement,validateState} from '../src/engine.mjs';
const prior=initialState();
const input=JSON.parse(readFileSync(new URL('./engine-fixtures/room.json',import.meta.url)));
input.mode='live';
input.evidence={source:'manual-owner-verified',observedAt:input.cutoff};
const announcement={episode:1,stateHash:input.previousStateHash,choices:prior.nextChoices,defaultChoice:'room',
  method:'comments',openedAt:'2026-12-26T23:00:00+03:30',cutoff:input.cutoff};
test('synthetic publication binds method, window, canon, default and choices',()=>{
  const result=validateAnnouncement(prior,input,announcement);
  assert.equal(result.lastTransition.winner,'room');
  for(const delta of [{episode:2},{stateHash:'0'.repeat(64)},{choices:['outside','room']},{defaultChoice:'outside'},
    {method:'native-poll'},{openedAt:input.cutoff},{openedAt:'2026-12-25T18:00:00Z'},{cutoff:null},{comments:[]}]){
    assert.throws(()=>validateAnnouncement(prior,input,{...announcement,...delta}));
  }
  result.lastTransition.counts.unknown=0;
  assert.throws(()=>validateState(result));
});
test('a saved aggregate cannot change a tie into a declared-order win',()=>{
  const tie=validateAnnouncement(prior,{...input,vote:{method:'comments',counts:{room:2,outside:2}}},announcement);
  tie.lastTransition.reason='declared-order-tie';
  assert.throws(()=>validateState(tie),/contradicts/);
});
