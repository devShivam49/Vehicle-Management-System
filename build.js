const fs = require('node:fs');
const files = ['index.html','config.js','storage.js'];
fs.mkdirSync('dist',{recursive:true});
for (const file of files) fs.copyFileSync(file,'dist/'+file);
if (process.argv.includes('--serve')) {
  require('node:http').createServer((req,res)=>{
    const path = req.url.split('?')[0];
    const file = path === '/' ? 'index.html' : path.slice(1);
    if (!files.includes(file)) return res.writeHead(404).end();
    res.setHeader('Content-Type',file.endsWith('js')?'text/javascript':'text/html; charset=utf-8');
    fs.createReadStream('dist/'+file).pipe(res);
  }).listen(3000,'127.0.0.1',()=>console.log('http://127.0.0.1:3000'));
}
