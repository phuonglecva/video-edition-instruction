const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'public');
http.createServer((req, res) => {
  const filename = path.join(root, req.url === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]));
  if (!filename.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
  fs.stat(filename, (error, stats) => {
    if (error || !stats.isFile()) { res.writeHead(404); res.end(); return; }
    const type = {'.js':'text/javascript','.html':'text/html','.mp4':'video/mp4','.mp3':'audio/mpeg'}[path.extname(filename)] || 'application/octet-stream';
    const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    const start = match ? Number(match[1]) : 0;
    const end = match && match[2] ? Math.min(Number(match[2]),stats.size-1) : stats.size-1;
    res.writeHead(match ? 206 : 200, {'Content-Type':type,'Content-Length':end-start+1,'Accept-Ranges':'bytes',...(match?{'Content-Range':`bytes ${start}-${end}/${stats.size}`}:{})});
    fs.createReadStream(filename,{start,end}).pipe(res);
  });
}).listen(4173,'127.0.0.1',()=>console.log('Server ready on 127.0.0.1:4173'));
