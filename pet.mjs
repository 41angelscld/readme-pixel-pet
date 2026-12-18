import {draw} from './draw.mjs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'

export function seed(word){
 if(/^[a-f0-9]{8}$/i.test(word))return word.toLowerCase()
 return createHash('sha256').update(word.normalize('NFC')).digest('hex').slice(0,8)
}
const moods=['Collecting stars','On a snack break','Exploring orbit','Tending the garden','Looking for friends','Chasing pixels','Taking a tiny nap']
function pet(word,day){
 const hex=seed(word),n=parseInt(hex,16)
 let rects=''
 const c={fillRect(x,y,w,h){rects+='<rect x="'+x/16+'" y="'+y/16+'" width="'+w/16+'" height="'+h/16+'" fill="'+c.fillStyle+'"/>'}}
 const name=draw(c,n)
 return {hex,name,mood:moods[(day+n)%7],rects}
}
export function generate(words,option='card',time=Date.now()){
 if(!words.length||words.length>2||!['avatar','card','pair'].includes(option))throw Error('Use one pet or two pets for a pair')
 const pets=words.map(w=>pet(w,Math.floor(time/86400000)))
 const portrait=option==='avatar',size=portrait?512:112, width=portrait?512:342*pets.length
 const tiles=pets.map(({name,mood,rects},i)=>{
  const panel=portrait?'':'<rect width="342" height="112" rx="18" fill="#261931"/>'
  const txt=portrait?'':'<g font-family="ui-monospace,monospace" fill="#fff"><text x="121" y="31" font-size="12" fill="#d0bcfb" letter-spacing="2">MOTE / PIXEL PET</text><text x="120" y="62" font-size="22" font-weight="bold">'+name+'</text><text x="121" y="86" font-size="14">'+mood+'</text></g>'
  const z=portrait?16:3,d=portrait?0:8
  return '<g transform="translate('+342*i+')">'+panel+'<g transform="translate('+d+' '+d+') scale('+z+')" clip-path="url(#tile)" shape-rendering="crispEdges">'+rects+'</g>'+txt+'</g>'
 })
 const names=pets.map(a=>a.name).join(' and ')
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+size+'" viewBox="0 0 '+width+' '+size+'" role="img" aria-label="'+names+'"><title>'+names+'</title><defs><clipPath id="tile"><rect width="32" height="32"/></clipPath></defs>'+tiles.join('')+'</svg>'
 const host='https://unform-tools.13angels444.workers.dev'
 const pairs=pets.map(x=>x.hex).join('-')
 const link=host+'/pixel-pet?via=badge'+(pets.length===2?'&feature=duet':'')+'#'+pairs
 const challenge=host+'/pet-pairs?via=challenge#'+pets[0].hex+'-6'
 const playable='[![Play my Pet Pairs memory board]('+host+'/cards/'+pets[0].hex+'.svg)]('+challenge+')'
 return {svg,link,names,challenge,playable,markdown:pets.map(x=>'[!['+x.name+']('+host+'/cards/'+x.hex+'.svg)]('+link+')').join(' ')}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 const [mode,...words]=process.argv.slice(2)
 if(!['avatar','card','pair','markdown','link','challenge','playable'].includes(mode)||!words.length||words.length>2||((['avatar','card','challenge','playable'].includes(mode))&&words.length!==1)||(mode==='pair'&&words.length!==2)){
  console.error('Usage: node pet.mjs avatar|card|pair|markdown|link|challenge|playable "pet seed" ["friend seed"]')
  process.exitCode=2
 }else{
  const result=generate(words,mode==='avatar'?mode:'card')
  console.log(['challenge','playable','markdown','link'].includes(mode)?result[mode]:result.svg)
 }
}
