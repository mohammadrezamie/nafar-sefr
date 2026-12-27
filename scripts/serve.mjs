import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT ?? 4173);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT');
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8', '.ttf':'font/ttf','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
function allowed(rel){return rel==='brand/reference-index.json' || rel.startsWith('web/') || rel.startsWith('brand/fonts/') || rel.startsWith('brand/character/') || rel.startsWith('state/') || rel.startsWith('episodes/');}
http.createServer(async (req,res)=>{
 try {
  if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return}
  const uri=new URL(req.url,'http://localhost');
  let rel=decodeURIComponent(uri.pathname).replace(/^\/+/, '');
  if(!rel||rel==='web'){res.writeHead(302,{Location:'/web/'+uri.search});res.end();return;}
  if(rel==='web/')rel='web/index.html';
  const p=path.resolve(root,rel); const resolved=path.relative(root,p).split(path.sep).join('/');
  if(!allowed(resolved)||resolved.startsWith('../')||resolved.split('/').some(s=>s.startsWith('.'))){res.writeHead(404);res.end('Not found');return}
  const actual=await fs.realpath(p);
  if(actual!==p){res.writeHead(404);res.end('Not found');return}
  const data=await fs.readFile(p);
  res.writeHead(200,{'Content-Type':mime[path.extname(p).toLowerCase()]??'application/octet-stream',
  'Content-Length':data.length,'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'});
  res.end(req.method==='HEAD'?undefined:data);
 } catch {res.writeHead(404);res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log('Reference lab: http://127.0.0.1:'+port+'/web/'));
