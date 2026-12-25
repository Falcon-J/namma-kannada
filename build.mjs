import { readFileSync, writeFileSync, mkdirSync, cpSync } from 'node:fs'
const html = readFileSync('index.html','utf8')
const data = readFileSync('lessons.json','utf8')
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',html.replace("await (await fetch('./lessons.json')).json()",()=>data.replaceAll('<','\\u003c')))
cpSync('audio','dist/audio',{recursive:true})
