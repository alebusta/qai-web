const $=id=>document.getElementById(id)
const ctx=$('case').getContext('2d')
const ink='#120c29',wine='#791333',red='#df2441',light='#ff5c53',gold='#ffb420',cream='#fff593'
function cabinet(pull=0){
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 function panel(x,y,w,h,c,r=2){
  box(x+r,y,w-2*r,h,c);box(x,y+r,w,h-2*r,c)
  if(r>2)box(x+2,y+2,w-4,h-4,c)
 }
 function frame(x,y,w,h,colors,r=4){
  colors.forEach((c,i)=>panel(x+i,y+i,w-2*i,h-2*i,c,Math.max(1,r-Math.floor(i/2))))
 }
 ctx.clearRect(0,0,220,226)
 // Lever
 frame(195,109,18,28,[ink,ink,'#9891b0','#423c64'])
 let y=72+pull
 frame(204,y,9,51,[ink,ink,'#8e87ad','#fff1ee','#ada8c9'],2)
 frame(198,y-10,21,21,[ink,ink,wine,wine,red],6)
 panel(201,y-7,14,11,light,3);box(204,y-5,5,3,'#fff1cd')
 // Cabinet
 frame(15,196,190,28,[ink,ink,'#51416c','#30254a','#211831'],5)
 box(19,217,182,2,'#47345f')
 frame(19,43,182,172,[ink,ink,wine,wine,light,red,red],6)
 box(23,60,2,140,'#ff8c62');box(195,60,3,140,wine)
 frame(25,66,170,73,[wine,ink,ink,'#ce651d',gold,cream,ink,ink,'#352042'],4)
 for(let i=0;i<3;i++){
  let x=32+i*54
  frame(x-1,74,50,59,[ink,ink,'#fff4cc'],2)
  for(let k=0;k<8;k++){
   let color=['#ac7081','#dba48b','#efc699','#ffdda4','#ffe6b3','#ffedc2','#fff0c6','#fff3ca'][k]
   box(x+1,76+k,46,1,color);box(x+1,130-k,46,1,color)
  }
 }
 for(let i=0;i<7;i++)for(let x of [25,195])box(x+(x===25?i:-i)-1,96+i,2,14-i*2,i?gold:wine)
 frame(26,139,168,59,[wine,light,ink,ink,'#584068','#332046','#261635'],4)
 for(let x of [32,186])for(let y of [145,189])box(x,y,2,2,'#92617c')
 for(let x of [36,147])for(let k=0;k<7;k++)box(x+k*6,201,4,8,wine)
 frame(84,199,52,13,[wine,ink,'#605073','#251a36'],2)
 box(92,204,36,3,ink)
 // Marquee
 frame(14,2,192,65,[ink,ink,wine,light,light,red,red,red,red,wine,ink,gold,cream,'#bc5626','#351532','#25132f'],9)
 for(let x=25;x<=195;x+=10)for(let y of [8,60])bulb(x,y)
 for(let x of [20,199])for(let y=16;y<59;y+=9)bulb(x,y)
 function bulb(x,y){
  panel(x-3,y-3,6,7,wine,1);panel(x-3,y-3,6,6,gold,1);panel(x-2,y-2,4,4,cream,1);box(x-1,y-2,2,2,'white')
 }
 for(let x of [41,179]){
  star(ctx,x,34,8,gold);star(ctx,x,33,6,cream)
  for(let d of [-1,1])star(ctx,x+5*d,34+d*13,2,'#ff8454')
 }
}
function star(c,x,y,s,color){
 c.fillStyle=color
 for(let i=-s;i<=s;i++){
  let w=Math.round(s*.65*(1-Math.abs(i)/s)**2)
  c.fillRect(x-w,y+i,2*w+1,1)
 }
}
cabinet()
function landscape(){
 let sky=$('sky'),c=sky.getContext('2d'),h=sky.height=270,w=sky.width=Math.round(270*innerWidth/innerHeight)
 let seed=348
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 function rect(x,y,a,b,col){c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
 let g=c.createLinearGradient(0,0,0,247)
 ;['#0c0b31','#21164e','#442380','#92469e','#ff8694','#ffbc84'].forEach((v,i)=>g.addColorStop(i/5,v))
 rect(0,0,w,h,g)
 for(let i=0;i<w*.64;i++){
  let x=Math.floor(rand()*w),y=Math.floor(rand()*185)
  if(i%13===0)star(c,x,y,1+i%3,i%2?'#ffdc90':'#ffecfa')
  else rect(x,y,1,1,rand()>.6?'#ffe3ce':'#ae91dc')
 }
 let mx=Math.floor(w*(w>305?.86:.79))
 for(let x=-11;x<=11;x++)for(let y=-11;y<=11;y++)if(x*x+y*y<=121&&(x-5)**2+(y+4)**2>103)rect(mx+x,38+y,1,1,y>7?'#ffc478':'#fff5b3')
 for(let i=0;i<26;i++)rect(w*.19-i,54+Math.floor(i/2),2,1,'rgba(255,210,205,'+(1-i/26)+')')
 for(let i=0;i<17;i++){
  let x=rand()*w,y=107+rand()*83
  for(let j=0;j<22;j++){
   let a=j*3,b=Math.floor((Math.sin(j/21*Math.PI)**2)*(9+Math.sin(j*.8)*4+rand()*2))
   rect(x+a,y-b,3,b+1,'#ff9db538')
  }
 }
 for(let layer=0;layer<3;layer++){
  let col=['#71377e','#442465','#241748'][layer],noise=0
  for(let x=0;x<w;x++){
   noise=noise*.91+rand()*3-1.5
   let y=195+layer*16+Math.sin(x*.039+layer*4)*13+Math.cos(x*.102+layer)*5+noise
   rect(x,y,1,100,col)
   if(layer&&rand()<.17)tree(x,y+3,rand()*15+5,col)
  }
 }
 function tree(x,y,size,col){
  rect(x-1,y-size,2,size,col)
  for(let i=1;i<size*.87;i++){
   let a=Math.floor(i*.19*(.65+(i*4/size)%1))
   rect(x-a,y-size+i,2*a+1,1,col)
  }
 }
 for(let i=0;i<w/4;i++)tree(rand()*w,270,25+rand()*52,'#130f32')
 rect(0,253,w,20,'#130f32')
 for(let i=0;i<w*.13;i++)rect(rand()*w,210+rand()*55,1,1,'#ffc662')
}
landscape()
window.addEventListener('resize',landscape)

function sprite(rows){
 let canvas=document.createElement('canvas')
 canvas.width=canvas.height=20
 let c=canvas.getContext('2d')
 let colors={x:'#321127',r:'#f62638',d:'#aa1136',p:'#ff8175',w:'#fffde2',g:'#42942f',l:'#9ee344',b:'#72312a',y:'#ffc213',o:'#e46b16',a:'#fff36a'}
 rows.trim().split('\n').forEach((line,i)=>[...line].forEach((key,j)=>{
  if(colors[key]){c.fillStyle=colors[key];c.fillRect(j+1,i+1,1,1)}
 }))
 return canvas.toDataURL()
}
const cherry=sprite(`
...........xxx
......xxxxxggx
....xxlllgxgbx
...xllgggxbxbx
..xggggxxbx.xbx
..xxxxxxbx..xbx
.....xbxx...xbx
....xbx.....xbx
..xxxxxx...xxxxx
.xprrrrdx.xprrrrx
xpwwrrrrxxpwwrrrdx
xpwrrrrdxxpwrrrrdx
xrrrrrrdxxrrrrrrdx
xrrrrrddxxrrrrrddx
.xrrdddx.xrwrdddx
..xxxxx...xddddx
...........xxxx
`)
const seven=sprite(`
.xxxxx......xxxxx
.xrrrxxxxxxxrrrdx
.xrpprrrrrrrrprdx
.xrwwwppppppprrdx
.xrprrrrrrrrrrdxx
.xrrxxxxxxrrrdxx
.xddx...xrrrdxx
.xxxx..xrprdxx
......xrprrdx
.....xrwrrdx
.....xrwrrdx
....xrwrrddx
....xrwrrdx
...xrwrrrdx
...xrrrrrdx
...xddddddx
...xxxxxxxx
`)
const bell=sprite(`
.......xxxx
......xyyyox
......xoxxox
.....xxxxxxox
....xayyyyyoox
...xawwayyyyoox
...xawayyyyyyox
...xwayyyyyyyox
...xayyyyyyyyoox
..xayyyyyyyyyoox
..xayyyyyyyyooxx
.xayyyyyyyyooyyox
xawaaaaaaaaaaaayox
xyyyyyyyyyyyyyyyox
.xoooooooooooooox
..xxxxxyyyoxxxxx
.......xxxx
`)
const heart=sprite(`
..................
..xxxxx....xxxxx
.xpprrrx..xprrrrx
xpwwrrrrxxrrrrrrdx
xpwrrrrrrrrrrrrrdx
xrrrrrrrrrrrrrrrdx
xrrrrrrrrrrrrrrddx
.xrrrrrrrrrrrrddx
..xrrrrrrrrrrddx
...xrrrrrrrrddx
....xrrrrrrddx
.....xrrrrddx
......xrrddx
.......xddx
........xx
`)
