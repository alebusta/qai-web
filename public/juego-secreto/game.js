const names=['Asier','Santiago','Joaquín']
const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/\u0301/g,'')
const message=$('message'), actions=$('actions'), back=$('back'), lever=$('lever')
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const symbols=[cherry,seven,bell,heart]
const reels=symbols.slice(0,3).map(src=>{
 const div=document.createElement('div'),img=new Image()
 div.className='reel'
 img.src=src
 img.alt=''
 div.append(img)
 $('reels').append(div)
 return img
})
let player,turn,goal,busy=false
const key=()=> 'regalo:v1:'+player
const memory={}
function save(){
 memory[player]={turn,goal}
 try{localStorage.setItem(key(),JSON.stringify(memory[player]))}catch{}
}
function read(){
 try{return JSON.parse(localStorage.getItem(key()))||memory[player]}catch{return memory[player]}
}
function show(text,small=false){
 message.className=small?'small':''
 message.textContent=text
}
function login(){
 player=null
 back.hidden=true
 lever.disabled=true
 reels.forEach((img,i)=>img.src=symbols[i])
 show('¿Cómo te llamas?')
 actions.innerHTML='<form><input aria-label="Tu nombre" placeholder="Tu nombre" autocomplete="off" maxlength="32" required><button>ENTRAR</button></form>'
 const form=actions.firstChild,input=form.firstChild
 form.onsubmit=e=>{
  e.preventDefault()
  player=names.find(n=>normalize(n)===normalize(input.value))
  if(!player){
   show('Revisa tu nombre e intenta otra vez',true)
   input.select()
   return
  }
  const state=read()
  goal=state?.goal??1+Math.floor(Math.random()*3)
  turn=state?.turn??0
  save()
  back.hidden=false
  if(turn>=goal)win()
  else ready()
 }
}
back.onclick=login
lever.onclick=spin
function ready(){
 show(turn===0?'¡Suerte, '+player+'!':turn===1?'¡Casi! Prueba otra vez':'¡Último giro!',turn===1)
 actions.innerHTML='<div id="lives"></div><button class="spin">GIRAR</button>'
 const lives=$('lives')
 lives.setAttribute('role','img')
 lives.setAttribute('aria-label',(3-turn)+' de 3 vidas')
 for(let i=0;i<3;i++){
  const img=new Image()
  img.src=heart
  img.alt=''
  if(i>=3-turn)img.className='used'
  lives.append(img)
 }
 actions.lastChild.onclick=spin
 lever.disabled=false
}
function spin(){
 if(!player||busy||turn>=goal)return
 busy=true
 back.hidden=lever.disabled=actions.lastChild.disabled=true
 turn++
 save()
 $('lives').children[3-turn].className='used'
 show('Girando…')
 const result=turn===goal?[seven,seven,seven]:turn===1?[bell,bell,cherry]:[seven,seven,heart]
 const start=performance.now()
 function frame(now){
  const t=now-start
  cabinet(reduce?0:Math.round(27*Math.max(0,1-Math.abs(t-190)/190)))
  reels.forEach((img,i)=>{
   const stop=reduce?350:1190+530*i
   if(t>=stop){
    img.style.transform=''
    img.src=result[i]
   }else if(!reduce){
    let phase=(t-stop)/92
    const f=phase-Math.floor(phase)
    img.src=symbols[(Math.round(phase)+40+i)%4]
    img.style.transform='translateY('+((f<.5?f:f-1)*112)+'%)'
   }
  })
  if(t<(reduce?400:2500))return requestAnimationFrame(frame)
  busy=false
  back.hidden=false
  if(turn===goal){win();if(!reduce)celebrate()}
  else ready()
 }
 requestAnimationFrame(frame)
}
function win(){
 lever.disabled=true
 reels.forEach(img=>img.src=seven)
 show('¡Ganaste, '+player+'!')
 actions.innerHTML='<strong>$100.000</strong> <span style="font-size:2.2cqw">PESOS</span>'
}
function celebrate(){
 const canvas=$('rain'),c=canvas.getContext('2d')
 const w=canvas.width=innerWidth,h=canvas.height=innerHeight
 const bits=Array.from({length:155},(_,i)=>[Math.random()*w,Math.random()*h,Math.random()+.65,[gold,cream,light,'#7affef','#fe84cc'][i%5]])
 const start=performance.now()
 function tick(t){
  c.clearRect(0,0,w,h)
  if(!player||t-start>4800)return
  for(const [x,y,v,color] of bits){
   c.fillStyle=color
   c.fillRect(x+Math.sin(t/230+y)*42,(t-start)*v*h/1500-y,8,5+Math.sin(t/90+x)*5)
  }
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
login()
