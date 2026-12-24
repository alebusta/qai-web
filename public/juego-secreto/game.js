const tester='Ale'
const names=['Asier','Santiago','Joaquín',tester]
const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/\u0301/g,'')
const message=$('message'), actions=$('actions'), back=$('back'), lever=$('lever')
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const sound=$('sound'), buffers={}
let context,output
try{sound.setAttribute('aria-pressed',localStorage.getItem('regalo:audio')!=='off')}catch{}
function enableAudio(){
 if(sound.getAttribute('aria-pressed')!=='true')return
 try{
  if(!context){
   context=new AudioContext()
   output=context.createGain()
   output.connect(context.destination)
   for(const [name,data] of Object.entries(clips)){
    const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
    context.decodeAudioData(bytes.buffer,buffer=>{buffers[name]=buffer},()=>{})
   }
  }
  output.gain.value=.7
  if(context.state!=='running')context.resume().catch(()=>{})
 }catch{sound.hidden=true}
}
function effect(name,rate=1){
 if(!buffers[name]||sound.getAttribute('aria-pressed')!=='true')return
 const source=context.createBufferSource()
 source.buffer=buffers[name]
 source.playbackRate.value=rate
 source.connect(output)
 source.start()
}
sound.onclick=()=>{
 const on=sound.getAttribute('aria-pressed')!=='true'
 sound.setAttribute('aria-pressed',on)
 try{localStorage.setItem('regalo:audio',on?'on':'off')}catch{}
 if(on)enableAudio()
 else if(output)output.gain.value=0
}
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
const key=()=> 'regalo:v2:'+player
const memory={}
function save(){
 if(player===tester)return
 memory[player]={turn,goal}
 try{localStorage.setItem(key(),JSON.stringify(memory[player]))}catch{}
}
function read(){
 if(player===tester)return
 try{return JSON.parse(localStorage.getItem(key()))||memory[player]}catch{return memory[player]}
}
function show(text,small=false){
 message.className=small?'small':''
 message.textContent=text
}
$('hearts').innerHTML=('<img alt="" src="'+heart+'">').repeat(3)
function winningTurn(){
 const roll=Math.random()
 return roll<.25?1:roll<.60?2:3
}
function rollReels(){
 if(turn===goal)return [seven,seven,seven]
 if(turn===1&&Math.random()<.5)return [bell,bell,cherry]
 const options=[cherry,bell,heart].filter(src=>src!==reels[2].src)
 return [seven,seven,options[Math.floor(Math.random()*options.length)]]
}
function login(){
 $('transfer').hidden=true
 $('rules').hidden=false
 player=null
 back.hidden=true
 lever.disabled=true
 reels.forEach((img,i)=>img.src=symbols[i])
 show('Ingresa tu nombre')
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
  $('rules').hidden=true
  enableAudio()
  startGame()
 }
}
function startGame(){
 $('transfer').hidden=true
 const state=read()
 goal=state?.goal??winningTurn()
 turn=state?.turn??0
 save()
 reels.forEach((img,i)=>img.src=symbols[i])
 back.hidden=false
 if(turn>=goal)win()
 else ready()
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
 enableAudio()
 if(!reduce)effect('spin',.8)
 let stopped=0
 back.hidden=lever.disabled=actions.lastChild.disabled=true
 turn++
 save()
 $('lives').children[3-turn].className='used'
 show('Girando…')
 const result=rollReels()
 const start=performance.now()
 function frame(now){
  const t=now-start
  cabinet(reduce?0:Math.round(27*Math.max(0,1-Math.abs(t-190)/190)))
  reels.forEach((img,i)=>{
   const stop=reduce?350:1190+530*i
   if(t>=stop){
    if(i>=stopped){
     stopped=i+1
     if(!reduce||i===2)effect('stop')
    }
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
  if(turn===goal){win();effect('win');if(!reduce)celebrate()}
  else ready()
 }
 requestAnimationFrame(frame)
}
function win(){
 $('transfer').hidden=false
 lever.disabled=true
 reels.forEach(img=>img.src=seven)
 show('¡Ganaste, '+player+'!')
 actions.innerHTML='<strong>$100.000</strong> <span style="font-size:2.2cqw">PESOS</span>'
 if(player===tester){
  const replay=document.createElement('button')
  replay.textContent='OTRA PARTIDA'
  replay.style.width='48%'
  replay.onclick=startGame
  actions.replaceChildren(replay)
  show('¡Ganaste $100.000!')
 }
}
function celebrate(){
 const canvas=$('rain'),c=canvas.getContext('2d')
 const w=canvas.width=innerWidth,h=canvas.height=innerHeight
 const bits=Array.from({length:155},(_,i)=>[Math.random()*w,Math.random()*h,Math.random()+.65,[gold,cream,light,'#7affef','#fe84cc'][i%5]])
 const start=performance.now()
 function tick(t){
  c.clearRect(0,0,w,h)
  if(!player||turn<goal||t-start>4800)return
  for(const [x,y,v,color] of bits){
   c.fillStyle=color
   c.fillRect(x+Math.sin(t/230+y)*42,(t-start)*v*h/1500-y,8,5+Math.sin(t/90+x)*5)
  }
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}
login()
