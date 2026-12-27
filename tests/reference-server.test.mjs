import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

test('local source viewer serves only reference paths and correct content types', async () => {
  const port = 41829;
  const proc=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});
  let done;
  try {
    await Promise.race([once(proc.stdout,'data'),once(proc,'exit').then(()=>{throw Error('server exited')})]);
    const base='http://127.0.0.1:'+port;
    const redir=await fetch(base+'/?view=avatar',{redirect:'manual'});
    assert.equal(redir.status,302);
    assert.equal(redir.headers.get('location'),'/web/?view=avatar');
    for(const [url, type] of [['/web/','text/html'],['/web/viewer.mjs','text/javascript'],['/web/vendor/three.module.min.js','text/javascript'],['/web/styles.css','text/css'],['/brand/character/identity.json','application/json'],['/brand/reference-index.json','application/json'],['/brand/fonts/NotoSansArabic-Regular.ttf','font/ttf'],['/state/world.json','application/json']]) {
      const r=await fetch(base+url);assert.equal(r.status,200,url);assert.match(r.headers.get('content-type'),new RegExp(type));assert.ok((await r.arrayBuffer()).byteLength>0,url);
    }
    const html=await (await fetch(base+'/web/')).text();assert.match(html,/lang="fa" dir="rtl"/);assert.match(html,/نفر صفر/);
    for(const url of ['/README.md','/.git/config','/web/%2e%2e/README.md','/web/no-such'])assert.equal((await fetch(base+url)).status,404,url);
    assert.equal((await fetch(base+'/web/',{method:'POST'})).status,405);
    done=true;
  } finally {proc.kill('SIGTERM');await once(proc,'exit').catch(()=>{});}
  assert.ok(done);
});
