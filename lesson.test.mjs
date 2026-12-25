import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import lessons from './lessons.json' with { type:'json' }

test('all scenes have playable prompts and two distinct replies',()=>{
  assert.equal(lessons.length,15)
  for(const [title,emotion,text,roman,meaning,choices,glosses,correct,tip,goal] of lessons){
    assert.ok([title,text,roman,meaning,tip,goal].every(Boolean))
    assert.ok(['confused','happy'].includes(emotion))
    assert.ok(text.length+emotion.length+2<=500)
    assert.equal(new Set(choices).size,2)
    assert.equal(glosses.length,2)
    assert.ok(choices[correct])
    assert.ok(glosses.every(s=>s.includes(' · ')))
  }
})

test('wrong answers allow retry, correct answers advance, routes switch and wrap',async()=>{
  const html=readFileSync('index.html','utf8')
  const code=html.split('<script type=module>')[1].split('</script>')[0]
  const element=()=>({children:[],append(b){this.children.push(b)},replaceChildren(){this.children=[]},click(){return this.onclick()}})
  const ids={}
  const doc={getElementById:id=>ids[id]??=element(),createElement:element}
  class Audio {error=true;pause(){}}
  const run=new Function('document','window','Audio','fetch','return (async()=>{'+code+'})()')
  await run(doc,{},Audio,async()=>Response.json(lessons))
  await ids.play.click()
  assert.match(ids.source.textContent,/No Kannada/)
  for(const lesson of lessons){
    assert.equal(ids.scene.textContent,lesson[0])
    ids.choices.children[1-lesson[7]].click()
    assert.ok(ids.next.hidden)
    ids.choices.children[lesson[7]].click()
    assert.equal(ids.next.hidden,false)
    ids.next.click()
  }
  assert.equal(ids.meter.value,15)
  assert.equal(ids.scene.textContent,'Destination')
  ids.route.selectedIndex=4
  ids.route.onchange()
  assert.equal(ids.scene.textContent,'First day')
})
