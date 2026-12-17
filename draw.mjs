export function draw(ctx,code){
 const colors=[['#d8f6dd','#5ae690','#20a572','#13352f'],['#ffe7c2','#ffa852','#e46148','#451c32'],['#efdeff','#c19aff','#8059cc','#2c2350'],['#d8f6ff','#74dbff','#428cd2','#122c55'],['#ffdee6','#fc879e','#d34873','#481934']]
  const [glow,fur,dark,ink]=colors[code%5]
  function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x*16,y*16,w*16,h*16)}
  rect(0,0,32,32,glow)
  rect(7,26,18,1,dark);rect(10,27,12,1,fur)
  let r=code
  const rand=()=>{r=(Math.imul(1664525,r)+1013904223)>>>0;return r/4294967296}
  for(let i=0;i<17;i++){const x=Math.floor(rand()*32),y=Math.floor(rand()*27);rect(x,y,1,1,'#ffffff');if(i%4===0){rect(x-1,y,3,1,'#fff');rect(x,y-1,1,3,'#fff')}}
  const ear=(code>>>4)%4,wide=(code>>>9)%3,height=(code>>>14)%3
  const half=(x,y,w,h,c)=>{rect(x,y,w,h,c);rect(32-x-w,y,w,h,c)}
  if(ear===0){half(8,5,4,9,ink);half(9,6,2,6,dark);half(9,4,2,1,ink)}
  if(ear===1){half(7,8,7,5,ink);half(8,7,5,2,ink);half(8,9,5,4,dark)}
  if(ear===2){half(11,5,2,7,ink);half(10,3,4,4,ink);half(11,4,2,2,fur)}
  if(ear===3){half(5,11,6,6,ink);half(6,12,4,4,dark)}
  half(9,22,6,4,ink);half(10,23,4,2,dark)
  for(let y=9-height;y<24;y++){
    const dist=Math.min(y-9+height,23-y)
    const w=dist===0?5:dist===1?7:dist===2?8:9+wide
    rect(16-w,y,w*2,1,ink)
    if(dist>0){const wi=w-(dist<=2?2:1);rect(16-wi,y,wi*2,1,y>20?dark:fur)}
  }
  half(10,12-height,3,1,glow);half(9,13-height,1,1,glow)
  const eye=10+((code>>>6)%2)
  half(eye,15,3,4,ink);half(eye,15,1,1,'white')
  half(eye-2,19,3,1,'#ff7788');rect(15,18,2,1,ink)
  if(code&8)rect(15,19,2,1,'#ff7b89')
  if(code&16){rect(15,10,2,3,dark);rect(14,11,4,1,dark)}
  if(code&64){half(6-wide,20,4,3,ink);half(7-wide,20,2,2,fur)}
  const name=['Pip','Moss','Nori','Tofu','Boba','Fig','Lumi','Bean'][(code>>>20)%8]+' '+['Drift','Moon','Sprout','Dew','Orbit','Bloom','Dust','Cloud'][(code>>>10)%8]
  return name
}
