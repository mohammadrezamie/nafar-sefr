#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { validateAnnouncement } from './engine.mjs';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { validateInput, validateState, initialState, advanceState, stateHash, citizenAt } from './engine.mjs';

const read = async p => JSON.parse(await readFile(p, 'utf8'));
const print = v => process.stdout.write(JSON.stringify(v,null,2)+'\n');
const allowed={validate:['published','input','state'],hash:['state'],advance:['published','input','state','out'],citizen:['state']};
const defaults={input:'episodes/0001/input.json',state:'state/world.json'};
function usage() {
  process.stdout.write('Usage: node src/engine-cli.mjs validate [--published SHA] [--input PATH] [--state PATH]\n'
    +'       node src/engine-cli.mjs hash [--state PATH]\n'
    +'       node src/engine-cli.mjs advance [--published SHA] --input PATH [--state PATH] --out PATH\n'
    +'       node src/engine-cli.mjs citizen INDEX [--state PATH]\n');
}
async function main(args) {
  const cmd=args.shift();
  if (cmd==='help'||cmd==='--help'||!cmd) return usage();
  if (!Object.hasOwn(allowed,cmd)) throw new Error('Unknown command');
  const positional=cmd==='citizen'?args.shift():null;
  const opts={};
  while(args.length) {
    const key=args.shift(),value=args.shift();
    if(!key?.startsWith('--')||!allowed[cmd].includes(key.slice(2))||!value||value.startsWith('--')||Object.hasOwn(opts,key.slice(2))) throw new Error('Invalid CLI arguments');
    opts[key.slice(2)]=value;
  }
  const statePath=opts.state??defaults.state;
  const state=validateState(await read(statePath));
  if (cmd==='hash') return process.stdout.write(stateHash(state)+'\n');
  if (cmd==='citizen') {
    if(!/^\d+$/.test(positional??'')) throw new Error('Citizen index must be a positive integer');
    return print(citizenAt(state,Number(positional)));
  }
  const inputPath=opts.input??defaults.input;
  const input=validateInput(await read(inputPath));
  if(input.mode==='live'){
    if(!/^[a-f0-9]{40}$/.test(opts.published??'')) throw new Error('Live input requires --published FULL_ANNOUNCEMENT_COMMIT');
    const episode=String(state.episode).padStart(4,'0');
    const announcement=JSON.parse(execFileSync('git',['show',opts.published+':episodes/'+episode+'/announcement.json'],
      {cwd:fileURLToPath(new URL('../',import.meta.url)),encoding:'utf8',maxBuffer:8192}));
    validateAnnouncement(state,input,announcement);
  }else if(opts.published)throw new Error('Only live evidence accepts --published');
  if (cmd==='validate') {
    if (input.mode==='initial' && (state.episode!==1 || stateHash(state)!==stateHash(initialState(input)))) throw new Error('Initial input and state do not match');
    if(input.mode!=='initial') {
      // Validate state linkage, chronology and choice IDs by computing in memory.
      advanceState(state,input);
    }
    return print({valid:true,episode:state.episode,mode:state.mode,stateHash:stateHash(state),inputHash:stateHash(input),note:input.mode==='live'?'Manual evidence declaration is not an independent platform verification.':'No actual Instagram data claimed.'});
  }
  if (!opts.input||!opts.out) throw new Error('advance requires explicit --input and --out');
  const next=advanceState(state,input);
  const out=resolve(opts.out);
  if(out===resolve(statePath)||out===resolve(inputPath)) throw new Error('Refusing to overwrite an input or state file; choose a fresh output');
  await mkdir(dirname(out),{recursive:true});
  // Immutable output: repeat with same input is engine-idempotent, but the CLI
  // intentionally refuses to overwrite an existing artifact.
  await writeFile(out,JSON.stringify(next,null,2)+'\n',{flag:'wx'});
  print({written:true,episode:next.episode,mode:next.mode,stateHash:stateHash(next)});
}
main(process.argv.slice(2)).catch(err=>{process.stderr.write('Error: '+err.message+'\n');process.exitCode=1;});
