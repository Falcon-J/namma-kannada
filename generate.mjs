import { writeFile, access } from 'node:fs/promises'
import lessons from './lessons.json' with {type:'json'}
const {SARVAM_API_KEY:key,SARVAM_MODEL:model}=process.env
if(!key || !model) throw Error('Set SARVAM_API_KEY and SARVAM_MODEL in .env')
for(const [i,lesson] of lessons.entries()){
  const path='audio/'+i+'.wav'
  if(await access(path).then(()=>true,e=>{if(e.code!=='ENOENT') throw e; return false})) continue
  const res=await fetch('https://api.sarvam.ai/text-to-speech',{
    method:'POST',signal:AbortSignal.timeout(90000),
    headers:{'Content-Type':'application/json','api-subscription-key':key},
    body:JSON.stringify({model,speaker:'suchitra_kn_narration',language_code:'kn-IN',output_audio_codec:'wav',text:'<'+lesson[1]+'>'+lesson[2]})
  })
  if(!res.ok) throw Error('Clip '+i+' failed: HTTP '+res.status)
  const data=await res.json()
  if(data.warnings?.length) throw Error('Review voice or tags for clip '+i)
  const wav=Buffer.from(data.audios?.[0] || '', 'base64')
  if(wav.length<=44 || wav.toString('ascii',0,4)!=='RIFF'||wav.toString('ascii',8,12)!=='WAVE') throw Error('Invalid WAV for clip '+i)
  await writeFile(path,wav)
  console.log('Saved',path)
}
