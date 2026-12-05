const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const port=Number(process.env.PORT||8095);
const server=http.createServer((req,res)=>{
const url=new URL(req.url,'http://localhost');
if((req.method==='GET'||req.method==='HEAD')&&(url.pathname==='/portraits-hd.webp'||url.pathname==='/heroes-complete.webp'||/^\/heroes-(000-019|020-039|040-059|060-079|080-099)\.webp$/.test(url.pathname))){const file=path.join(__dirname,path.basename(url.pathname));let stat;try{stat=fs.statSync(file)}catch{res.writeHead(404,{'Cache-Control':'no-store'});return res.end()}res.writeHead(200,{'Content-Type':'image/webp','Content-Length':stat.size,'Cache-Control':'public, max-age=3600','X-Content-Type-Options':'nosniff'});if(req.method==='HEAD')return res.end();const stream=fs.createReadStream(file);stream.on('error',()=>res.destroy());return stream.pipe(res)}
if(req.method==='GET'&&url.pathname==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,version:'3.2',completeArt:fs.existsSync(path.join(__dirname,'heroes-complete.webp')),hdArt:fs.existsSync(path.join(__dirname,'portraits-hd.webp')),portraitSheets:['000-019','020-039','040-059','060-079','080-099'].filter(n=>fs.existsSync(path.join(__dirname,'heroes-'+n+'.webp'))).length}))}
if(req.method==='GET'&&url.pathname==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});return res.end(fs.readFileSync(path.join(__dirname,'index.html')))}
res.writeHead(404);res.end('Not found');
});server.listen(port,process.env.HOST||'127.0.0.1',()=>console.log('Tower of Power listening on '+port));
