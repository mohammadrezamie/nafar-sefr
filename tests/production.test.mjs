import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateProduction } from '../scripts/validate-production.mjs';

test('initial Google handoff has a complete verified frame and file contract',()=>{
  const {production, required} = validateProduction();
  assert(required.includes('episodes/0001/production.json'));
  assert(required.includes('brand/fonts/Vazirmatn.woff2'));
  assert.equal( production.shots.at(-1).end, production.frameCount);
});

test('reject stale state, unsupported speakers, invented verification and unapproved blocking',()=>{
  const {production} = validateProduction();
  for(const change of [
    p=>p.episode++, p=>p.inputHash='stale', p=>p.stateHash='stale',
    p=>p.speaker='mina', p=>p.voiceSlot='narrator.fa.v1', p=>p.providerVerified=true,
    p=>p.audioTiming=[], p=>p.shots[0].end++, p=>p.shots[1].props.push('phone'),
    p=>p.shots[2].camera='neighborhood', p=>p.shots[3].face='unknown',
    p=>p.speechTargets[1].start=0, p=>p.speechTargets[2].line=1,
    p=>p.speechTargets[3].end=500.5, p=>p.speechTargets[5].end=961,
    p=>p.visemes.pop(), p=>p.geometryRevision='unapproved', p=>p.extra=true
  ]) {
    const copy=structuredClone(production);
    change(copy);
    assert.throws(()=>validateProduction(copy),assert.AssertionError,String(change));
  }
});
