// Private, in-memory helper for an operator who has already reduced comments to
// normalized votes and opaque per-episode keys. Use a private, per-episode keyed
// HMAC for voterKey, never an unsalted public hash of a username or profile ID. Never logs or returns input keys.
// Do not persist these records, upload them, or use this with direct platform API.
import { CHOICES } from './engine.mjs';

export function aggregatePrivateVotes(records, { choices, cutoff, openedAt = null }) {
  if (!Array.isArray(records) || !Array.isArray(choices) || choices.length<2 || choices.length>3 ||
      new Set(choices).size!==choices.length || choices.some(x=>!Object.hasOwn(CHOICES,x))) throw new Error('Invalid vote aggregation inputs');
  function ms(value) {
    if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return NaN;
    const time=Date.parse(value), offset=value.endsWith('Z')?0:(value.slice(-6,-5)==='+'?1:-1)*(Number(value.slice(-5,-3))*60+Number(value.slice(-2)));
    if (!Number.isFinite(time)||!Number.isFinite(offset)||(!value.endsWith('Z')&&(Number(value.slice(-5,-3))>23||Number(value.slice(-2))>59||value.endsWith('-00:00')))) return NaN;
    // Catch common JS date rollovers, including 24:00 and impossible dates.
    const normalized=new Date(time+offset*60000).toISOString().slice(0,19);
    return normalized===value.slice(0,19)?time:NaN;
  }
  const cutoffMs=ms(cutoff), startMs=openedAt===null?Number.NEGATIVE_INFINITY:ms(openedAt);
  if (!Number.isFinite(cutoffMs)||Number.isNaN(startMs)||startMs>cutoffMs) throw new Error('Invalid voting window');
  const latest=new Map(), counts=Object.fromEntries(choices.map(c=>[c,0]));
  const diagnostics={validRecords:0,late:0,beforeOpen:0,invalid:0,duplicates:0,ambiguous:0};
  for (const r of records) {
    const keys=r&&typeof r==='object'&&!Array.isArray(r)?Object.keys(r).sort():[];
    if (keys.join(',')!=='choice,timestamp,voterKey' || typeof r.voterKey!=='string' ||
        !/^[0-9a-f]{64}$/.test(r.voterKey) || !choices.includes(r.choice)) {diagnostics.invalid++; continue}
    const t=ms(r.timestamp);
    if (!Number.isFinite(t)) {diagnostics.invalid++;continue}
    if (t>cutoffMs) {diagnostics.late++;continue}
    if (t<startMs) {diagnostics.beforeOpen++;continue}
    diagnostics.validRecords++;
    const old=latest.get(r.voterKey);
    if (old) diagnostics.duplicates++;
    if (!old||t>old.time) latest.set(r.voterKey,{time:t,choices:new Set([r.choice])});
    else if (t===old.time) old.choices.add(r.choice);
  }
  for(const entry of latest.values()) {
    if(entry.choices.size!==1){diagnostics.ambiguous++;continue}
    counts[[...entry.choices][0]]++;
  }
  return {vote:{method:'comments',counts},diagnostics};
}
