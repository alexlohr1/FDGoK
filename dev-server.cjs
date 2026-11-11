/** Dependency-free local development server. npm run dev */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT || 5173);
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.svg':'image/svg+xml','.woff2':'font/woff2'};
const cfg = JSON.parse(fs.readFileSync(path.join(root,'vercel.json'),'utf8'));
http.createServer((req,res)=>{
  let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname)}catch{return res.writeHead(400).end('Bad request')}
  const rule=(cfg.redirects||[]).find(x=>x.source===pathname);
  if(rule){res.writeHead(308,{location:rule.destination}).end();return}
  const requested=pathname.endsWith('/')?pathname+'index.html':pathname;
  const fp=path.resolve(root,'.'+requested);
  if(fp!==root&&!fp.startsWith(root+path.sep)){res.writeHead(403).end('Forbidden');return}
  let file=fp;
  try{if(fs.statSync(file).isDirectory())file=path.join(file,'index.html')}catch{}
  fs.readFile(file,(err,data)=>{
    if(err){res.writeHead(404,{'content-type':'text/plain'}).end('Not found');return}
    res.writeHead(200,{'content-type':mime[path.extname(file).toLowerCase()]||'application/octet-stream','cache-control':'no-cache'});
    res.end(req.method==='HEAD'?undefined:data);
  });
}).listen(port,'127.0.0.1',()=>console.log(`FDG Kendall preview: http://localhost:${port}/  (Spanish: http://localhost:${port}/es/)`));
