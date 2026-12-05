const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const port=Number(process.env.PORT||8095);
const server=http.createServer((req,res)=>{
const url=new URL(req.url,'http://localhost');
if(req.method==='GET'&&url.pathname==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,version:'0.1.1'}))}
if(req.method==='GET'&&url.pathname==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});return res.end(fs.readFileSync(path.join(__dirname,'index.html')))}
res.writeHead(404);res.end('Not found');
});server.listen(port,process.env.HOST||'127.0.0.1',()=>console.log('Tower of Power listening on '+port));
