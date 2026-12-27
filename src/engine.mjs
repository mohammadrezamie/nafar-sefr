import { createHash } from 'node:crypto';

export const SCHEMA_VERSION = 1;
export const METRICS = ['followers', 'likes', 'shares', 'reposts', 'saves'];
export const POPULATION_MILESTONES = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000, 10000, 30000];
const MAX_COUNT = 100_000_000;
const GENESIS_OPTIONS = ['room', 'outside'];
const GENESIS_DEFAULT = 'room';

// Fictional, predeclared graph. Both outcomes alter the canonical world;
// a script may not silently replace an outcome or choose a new option.
export const CHOICES = Object.freeze({
  room: { location: 'apartment', action: 'room-arranged', add: ['folded-blanket'], next: ['repair', 'neighbor'] },
  outside: { location: 'neighborhood', action: 'neighborhood-explored', add: ['street-map'], next: ['cafe', 'park'] },
  repair: { location: 'apartment', action: 'lamp-repaired', add: ['working-lamp'], next: ['workshop', 'bookshop'] },
  neighbor: { location: 'neighborhood', action: 'neighbor-met', add: ['neighbor-note'], next: ['workshop', 'bookshop'] },
  cafe: { location: 'cafe', action: 'cafe-visited', add: ['tea-recipe'], next: ['workshop', 'bookshop'] },
  park: { location: 'park', action: 'park-visited', add: ['leaf'], next: ['workshop', 'bookshop'] },
  workshop: { location: 'workshop', action: 'workshop-tried', add: ['tool'], next: ['save', 'buy-tool'] },
  bookshop: { location: 'bookshop', action: 'bookshop-tried', add: ['notebook'], next: ['save', 'buy-tool'] },
  save: { location: 'apartment', action: 'supplies-saved', add: ['savings-token'], next: ['help', 'follow-clue'] },
  'buy-tool': { location: 'market', action: 'tool-acquired', add: ['new-tool'], next: ['help', 'follow-clue'] },
  help: { location: 'neighborhood', action: 'neighbor-helped', add: ['kindness-note'], next: ['trust', 'wait'] },
  'follow-clue': { location: 'neighborhood', action: 'clue-followed', add: ['clue-card'], next: ['trust', 'wait'] },
  trust: { location: 'neighborhood', action: 'friend-trusted', add: ['friend-card'], next: ['restore', 'learn'] },
  wait: { location: 'apartment', action: 'decision-delayed', add: ['plan'], next: ['restore', 'learn'] },
  restore: { location: 'apartment', action: 'home-restored', add: ['home-plan'], next: ['fix', 'build'] },
  learn: { location: 'bookshop', action: 'skill-learned', add: ['lesson-note'], next: ['fix', 'build'] },
  fix: { location: 'workshop', action: 'object-fixed', add: ['repaired-object'], next: ['host', 'play'] },
  build: { location: 'workshop', action: 'object-built', add: ['built-object'], next: ['host', 'play'] },
  host: { location: 'apartment', action: 'tea-hosted', add: ['tea-set'], next: ['open', 'trace'] },
  play: { location: 'neighborhood', action: 'game-played', add: ['game-card'], next: ['open', 'trace'] },
  open: { location: 'apartment', action: 'box-opened', add: ['secret-note'], next: ['careful', 'creative'] },
  trace: { location: 'neighborhood', action: 'note-traced', add: ['new-clue'], next: ['careful', 'creative'] },
  careful: { location: 'apartment', action: 'careful-plan', add: ['safe-plan'], next: ['stay', 'travel'] },
  creative: { location: 'workshop', action: 'creative-plan', add: ['creative-plan'], next: ['stay', 'travel'] },
  stay: { location: 'apartment', action: 'home-celebrated', add: ['home-memory'], next: ['room', 'outside'] },
  travel: { location: 'neighborhood', action: 'trip-planned', add: ['trip-memory'], next: ['room', 'outside'] }
});

const die = message => { throw new Error(message); };
const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x) &&
  (Object.getPrototypeOf(x) === Object.prototype || Object.getPrototypeOf(x) === null);
function exactKeys(obj, keys, label) {
  if (!isObj(obj)) die(label + ' must be an object');
  const actual = Object.keys(obj).sort();
  const expected = [...keys].sort();
  if (actual.length !== expected.length || actual.some((k, i) => k !== expected[i])) {
    die(label + ' has missing or unexpected fields');
  }
}
function count(v, label, nullable = false) {
  if (nullable && v === null) return;
  if (!Number.isSafeInteger(v) || v < 0 || v > MAX_COUNT) die(label + ' must be a non-negative integer within range');
}
function sha256(v) { return /^[0-9a-f]{64}$/.test(v ?? '') && typeof v === 'string'; }
function dateMs(value) {
  // Reject ambiguous/no-offset timestamps and silent calendar rollover.
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) die('Timestamp must be RFC 3339 with offset');
  const [ys, mos, ds] = value.slice(0, 10).split('-');
  const y = Number(ys), mo = Number(mos), d = Number(ds);
  const hour = Number(value.slice(11, 13)), min = Number(value.slice(14, 16)), sec = Number(value.slice(17, 19));
  const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (y < 1 || mo < 1 || mo > 12 || d < 1 || d > days[mo - 1] || hour > 23 || min > 59 || sec > 59) die('Invalid timestamp calendar');
  if (!value.endsWith('Z')) {
    if (Number(value.slice(-5, -3)) > 23 || Number(value.slice(-2)) > 59 || value.endsWith('-00:00')) die('Invalid or unknown timestamp offset');
  }
  const ms = Date.parse(value);
  if (!Number.isFinite(ms)) die('Invalid timestamp');
  return ms;
}
function checkedChoices(v, defaultChoice) {
  if (!Array.isArray(v) || v.length < 2 || v.length > 3 || new Set(v).size !== v.length ||
      v.some(x => typeof x !== 'string' || !Object.hasOwn(CHOICES, x))) die('Choices must be distinct declared IDs');
  if (!v.includes(defaultChoice)) die('Default is not a declared choice');
}
const equalArray = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function assertMetricObject(metrics) {
  exactKeys(metrics, METRICS, 'metrics');
  for (const k of METRICS) count(metrics[k], 'metrics.' + k, true);
}

function canonical(value) {
  if (value === null || typeof value === 'string' || typeof value === 'boolean' || (typeof value === 'number' && Number.isFinite(value))) return JSON.stringify(value);
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (!isObj(value)) die('Only canonical JSON values are supported');
  return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + canonical(value[k])).join(',') + '}';
}

export function stateHash(value) {
  return createHash('sha256').update(canonical(value)).digest('hex');
}

export function validateInput(input) {
  if (!isObj(input)) die('Input must be an object');
  if (input.schemaVersion !== SCHEMA_VERSION) die('Unsupported schemaVersion');
  count(input.episode, 'episode');
  if (input.episode < 1) die('episode must be at least one');
  count(input.previousEpisode, 'previousEpisode');
  if (input.previousEpisode !== input.episode - 1) die('Episode sequence does not agree');
  assertMetricObject(input.metrics);
  if (input.mode === 'initial') {
    exactKeys(input, ['schemaVersion','episode','mode','previousEpisode','cutoff','metrics','vote','nextChoices','defaultChoice'], 'initial input');
    if (input.episode !== 1 || input.previousEpisode !== 0 || input.cutoff !== null || input.vote !== null ||
        METRICS.some(k => input.metrics[k] !== null) || !equalArray(input.nextChoices, GENESIS_OPTIONS) ||
        input.defaultChoice !== GENESIS_DEFAULT) die('Initial input must not claim any observed metrics or votes');
    return input;
  }
  if (!['live','fixture'].includes(input.mode) || input.episode < 2) die('Unsupported transition mode');
  exactKeys(input, ['schemaVersion','episode','mode','previousEpisode','cutoff','previousStateHash','metrics','vote','evidence'], 'transition input');
  if (!sha256(input.previousStateHash)) die('previousStateHash must be a SHA-256 digest');
  dateMs(input.cutoff);
  if (input.mode === 'live') {
    exactKeys(input.evidence, ['source','observedAt'], 'evidence');
    if (input.evidence.source !== 'manual-owner-verified') die('Live data must be explicitly declared manually verified');
    if (input.vote === null) die('Live progression requires verified vote counts; missing vote data is not zero');
    if (dateMs(input.evidence.observedAt) < dateMs(input.cutoff)) die('Evidence cannot predate cutoff');
  } else {
    if (input.evidence !== null) die('Fixture evidence must be null');
  }
  if (input.vote !== null) {
    exactKeys(input.vote, ['method','counts'], 'vote');
    if (!['comments','native-poll'].includes(input.vote.method)) die('Exactly one recognized voting method is allowed');
    if (!isObj(input.vote.counts) || Object.keys(input.vote.counts).length < 2 || Object.keys(input.vote.counts).length > 3) die('Votes must have 2–3 aggregate options');
    for (const [k,v] of Object.entries(input.vote.counts)) {
      if (!Object.hasOwn(CHOICES,k)) die('Undeclared choice');
      count(v, 'vote count');
    }
    count(Object.values(input.vote.counts).reduce((a,b)=>a+b,0), 'total votes');
  }
  return input;
}

export function initialState(input = {
  schemaVersion: 1, episode: 1, mode: 'initial', previousEpisode: 0,
  cutoff: null, metrics: { followers: null, likes: null, shares: null, reposts: null, saves: null },
  vote: null, nextChoices: GENESIS_OPTIONS, defaultChoice: GENESIS_DEFAULT
}) {
  validateInput(input);
  if (input.mode !== 'initial') die('initialState only accepts initial input');
  return {
    schemaVersion: 1, episode: 1, fictional: true, mode: 'initial',
    population: {active: null, highWater: 0},
    energy: 0, energyProvisional: true, metrics: {...input.metrics},
    world: { location: 'apartment', action: 'arrived', inventory: ['key','box'], unlocks: [] },
    nextChoices: [...GENESIS_OPTIONS], defaultChoice: GENESIS_DEFAULT,
    lastTransition: null
  };
}

function energyFor(likes) { return likes === null || likes < 10 ? 0 : likes < 25 ? 1 : likes < 50 ? 2 : 3; }

export function validateState(s) {
  exactKeys(s, ['schemaVersion','episode','fictional','mode','population','energy','energyProvisional','metrics','world','nextChoices','defaultChoice','lastTransition'], 'state');
  if (s.schemaVersion !== 1 || s.fictional !== true || !['initial','live','fixture'].includes(s.mode) || !Number.isSafeInteger(s.episode) || s.episode < 1) die('Invalid state header');
  assertMetricObject(s.metrics);
  exactKeys(s.population, ['active','highWater'], 'population');
  count(s.population.active, 'active population', true);
  count(s.population.highWater, 'population high water');
  if (s.population.active !== null && s.population.active > s.population.highWater) die('Population exceeds high water');
  if (s.metrics.followers !== s.population.active) die('Population active count differs from observed follower snapshot');
  if (!Number.isSafeInteger(s.energy) || s.energy < 0 || s.energy > 3 || s.energy !== energyFor(s.metrics.likes) ||
      s.energyProvisional !== (s.metrics.likes === null)) die('Invalid energy');
  if (s.episode === 1 && (s.lastTransition !== null || s.mode !== 'initial' || stateHash(s) !== stateHash(initialState()))) die('Invalid genesis state');
  if (s.episode > 1 && (s.lastTransition === null || s.mode === 'initial')) die('Missing transition record');
  checkedChoices(s.nextChoices, s.defaultChoice);
  exactKeys(s.world, ['location','action','inventory','unlocks'], 'world');
  if (typeof s.world.location !== 'string' || typeof s.world.action !== 'string' ||
      !Array.isArray(s.world.inventory) || s.world.inventory.some(x => typeof x !== 'string') ||
      new Set(s.world.inventory).size !== s.world.inventory.length || !Array.isArray(s.world.unlocks) ||
      !equalArray(s.world.unlocks, POPULATION_MILESTONES.filter(x=>x<=s.population.highWater))) die('Invalid world state');
  if (s.lastTransition !== null) {
    exactKeys(s.lastTransition, ['inputHash','previousStateHash','cutoff','method','counts','total','winner','reason','observedAt'], 'transition');
    const t = s.lastTransition;
    if (!sha256(t.inputHash) || !sha256(t.previousStateHash) || !Object.hasOwn(CHOICES,t.winner)) die('Invalid transition digest or winner');
    dateMs(t.cutoff);
    if (s.mode === 'live') {
      if (dateMs(t.observedAt) < dateMs(t.cutoff)) die('Live evidence predates cutoff');
      if (t.method === null) die('Live vote data cannot be missing');
    }
    else if (t.observedAt !== null) die('Fixture evidence is invalid');
    if (t.method === null) {
      if (t.total !== null || t.counts !== null || t.reason !== 'default-missing-vote-data') die('Invalid missing vote data');
    } else {
      if (!['comments','native-poll'].includes(t.method) || !isObj(t.counts) ||
          !Object.hasOwn(t.counts,t.winner)) die('Invalid aggregate votes');
      const choices=[GENESIS_OPTIONS,...Object.values(CHOICES).map(x=>x.next)].find(options=>
        options.length===Object.keys(t.counts).length && options.every(k=>Object.hasOwn(t.counts,k)));
      if (!choices) die('Invalid aggregate votes');
      for (const value of Object.values(t.counts)) count(value, 'votes');
      if (t.total !== Object.values(t.counts).reduce((a,b)=>a+b,0) || !['majority','default-no-votes','default-tie','declared-order-tie'].includes(t.reason)) die('Invalid vote tally');
      count(t.total,'total votes');
      const outcome=resolveVote({nextChoices:choices,defaultChoice:choices[0]},t);
      if (outcome.winner!==t.winner || outcome.reason!==t.reason)
        die('Winner or vote reason contradicts the counts');
    }
    const applied=CHOICES[t.winner];
    if (s.world.location!==applied.location || s.world.action!==applied.action ||
        !applied.add.every(x=>s.world.inventory.includes(x)) || !equalArray(s.nextChoices,applied.next) ||
        s.defaultChoice!==applied.next[0]) die('World state contradicts the applied choice');
  }
  return s;
}

function resolveVote(state, vote) {
  if (vote === null) return {method:null,counts:null,total:null,winner:state.defaultChoice,reason:'default-missing-vote-data'};
  exactKeys(vote.counts, state.nextChoices, 'vote counts');
  const counts = Object.fromEntries(state.nextChoices.map(x=>[x,vote.counts[x]]));
  const total = Object.values(counts).reduce((a,b)=>a+b,0);
  if (total === 0) return {method:vote.method,counts,total,winner:state.defaultChoice,reason:'default-no-votes'};
  const max = Math.max(...Object.values(counts));
  const winners = state.nextChoices.filter(x=>counts[x]===max);
  if (winners.length === 1) return {method:vote.method,counts,total,winner:winners[0],reason:'majority'};
  const defaultWins = winners.includes(state.defaultChoice);
  return {method:vote.method,counts,total,winner:defaultWins?state.defaultChoice:winners[0],reason:defaultWins?'default-tie':'declared-order-tie'};
}

export function advanceState(previous, input) {
  validateState(previous); validateInput(input);
  if (input.mode === 'initial') {
    if (previous.episode === 1 && stateHash(previous) === stateHash(initialState(input))) return structuredClone(previous);
    die('Initial input cannot overwrite existing state');
  }
  const digest = stateHash(input);
  if (input.episode === previous.episode) {
    if (previous.lastTransition?.inputHash === digest) return structuredClone(previous);
    die('Conflicting replay for already applied episode');
  }
  if (input.previousEpisode !== previous.episode || input.episode !== previous.episode + 1) die('Only the next episode may advance');
  if (previous.mode === 'fixture' && input.mode === 'live') die('Fixture state cannot become live');
  if (previous.mode === 'live' && input.mode === 'fixture') die('Fixture input cannot overwrite live state');
  const previousHash = stateHash(previous);
  if (input.previousStateHash !== previousHash) die('Previous state hash mismatch');
  if (previous.lastTransition && dateMs(input.cutoff) <= dateMs(previous.lastTransition.cutoff)) die('Cutoff must move forward');
  const result = resolveVote(previous,input.vote);
  const branch = CHOICES[result.winner];
  const highWater = Math.max(previous.population.highWater,input.metrics.followers ?? 0);
  return validateState({
    schemaVersion:1, episode:input.episode, fictional:true, mode:input.mode,
    population:{active:input.metrics.followers,highWater},
    energy:energyFor(input.metrics.likes), energyProvisional:input.metrics.likes===null,
    metrics:{...input.metrics},
    world:{
      location:branch.location, action:branch.action,
      inventory:[...new Set([...previous.world.inventory,...branch.add])],
      unlocks:POPULATION_MILESTONES.filter(x=>x<=highWater)
    },
    nextChoices:[...branch.next],defaultChoice:branch.next[0],
    lastTransition:{inputHash:digest,previousStateHash:previousHash,cutoff:input.cutoff,...result,observedAt:input.evidence?.observedAt??null}
  });
}

// Citizen slots are fictional deterministic indices (never social identities).
// No population-sized array needs to be saved. If the total count is unknown,
// whether a slot is active is unknown, even when it exists historically.
export function citizenAt(state,index) {
  validateState(state);
  if (!Number.isSafeInteger(index) || index < 1 || index > state.population.highWater) die('Citizen index is outside the historical population');
  const bits=createHash('sha256').update('nafar-sefr-citizen-v1:'+index).digest();
  return {
    id:'citizen-'+String(index).padStart(6,'0'),
    active:state.population.active===null?null:index<=state.population.active,
    fictional:true,
    traits:{ archetype:['maker','reader','explorer','neighbor','artist'][bits[0]%5],
      accent:['teal','amber','cream','navy'][bits[1]%4], curiosity:bits[2]%5+1 }
  };
}

// Additional publication gate. advanceState remains a pure simulation primitive.
export function validateAnnouncement(previous,input,announcement) {
  validateState(previous);
  validateInput(input);
  exactKeys(announcement,['episode','stateHash','choices','defaultChoice','method','openedAt','cutoff'],'announcement');
  if (input.mode!=='live' || announcement.episode!==previous.episode ||
      previous.episode!==input.previousEpisode || previous.mode==='fixture' ||
      announcement.stateHash!==stateHash(previous) || input.previousStateHash!==announcement.stateHash ||
      !equalArray(announcement.choices,previous.nextChoices) ||
      announcement.defaultChoice!==previous.defaultChoice ||
      announcement.method!==input.vote.method || announcement.cutoff!==input.cutoff)
    die('Announcement does not match live evidence');
  const opened=dateMs(announcement.openedAt);
  if (opened>=dateMs(input.cutoff) || (previous.lastTransition && opened<=dateMs(previous.lastTransition.cutoff)))
    die('Invalid announced voting window');
  if (previous.episode===1) {
    const local=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran',calendar:'gregory',dateStyle:'short'}).format(opened);
    const tomorrow=new Date(Date.parse(local+'T00:00:00Z')+86400000).toISOString().slice(0,10);
    if (announcement.method!=='comments' || dateMs(input.cutoff)!==dateMs(tomorrow+'T18:00:00+03:30'))
      die('Pilot requires comments until tomorrow at 18:00 Tehran time');
  }
  return advanceState(previous,input);
}
