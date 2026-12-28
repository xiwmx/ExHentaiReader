// Run with node dev-server.cjs
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const host = '127.0.0.1';
const port = 8080;
const origin = `http://${host}:${port}`;
const assets = new Set([
  'Reader_V2_PC.js', 'Reader_V2.js', 'Reader_V2.min.css', 'tag.json.js', 'tag-translations.js'
]);

function bookmark(label, file) {
  const code = `javascript:(function(){var s=document.createElement("script");s.id="exReader";s.src="${origin}/${file}";document.body.appendChild(s)}())`;
  return `<a draggable="true" href='${code}'>${label}</a>`;
}

const home = `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Reader V2 development</title>
<style>
  body { font: 17px/1.6 system-ui; max-width: 36rem; margin: 10vh auto; padding: 1rem; }
  a { display: inline-block; background: #174c94; color: white; padding: .6rem 1rem;
      border-radius: .5rem; margin: .3rem .5rem .3rem 0; text-decoration: none; cursor: grab; }
</style>
<h1>Reader V2 development</h1>
<p>Drag a link to your bookmarks bar. Open a gallery and click the bookmark to run the local script.</p>
${bookmark('Local Reader • PC', 'Reader_V2_PC.js')}
${bookmark('Local Reader • Mobile', 'Reader_V2.js')}
<p>After saving changes, reload the gallery and click the bookmark again.</p>`;

http.createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.headers.host !== `${host}:${port}` || !['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return res.writeHead(403).end();
  }
  const file = req.url.split('?')[0].slice(1);
  if (!file) return res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(home);
  if (!assets.has(file)) return res.writeHead(404).end();
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') {
    return res.writeHead(204, { 'Access-Control-Allow-Private-Network': 'true' }).end();
  }
  fs.readFile(path.join(__dirname, file), (error, data) => {
    if (error) return res.writeHead(500).end('Cannot read ' + file);
    const type = file.endsWith('.css') ? 'text/css' : 'text/javascript';
    res.writeHead(200, { 'Content-Type': type + '; charset=utf-8' }).end(data);
  });
}).listen(port, host, () => console.log(origin));
