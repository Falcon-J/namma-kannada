import { createServer } from 'node:http'
import { readFileSync } from 'node:fs'

const files = new Map()
for(const path of ["/","/lessons.json",...Array.from({length:15},(_,i)=>'/audio/'+i+'.wav')]){
  try { files.set(path,readFileSync(new URL("."+(path==="/" ? "/index.html":path),import.meta.url))) }
  catch(e){ if(e.code!=="ENOENT" || !path.endsWith(".wav")) throw e }
}
const port = Number(process.env.PORT ?? 8080)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Invalid PORT')

createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.writeHead(405, { Allow: 'GET, HEAD' }).end()
  }
  const path = req.url.split('?')[0]
  if (path === '/health') return res.writeHead(200, {'Content-Type':'application/json'}).end('{"ok":true}')
  if (files.has(path)) return res.writeHead(200, {'Content-Type':path==='/'?'text/html; charset=utf-8':path.endsWith('.wav')?'audio/wav':'application/json'}).end(files.get(path))
  res.writeHead(404).end('Not found')
}).listen(port, '0.0.0.0', () => console.log('Listening on', port))
