const ctx=game.getContext('2d'),fmt=n=>n.toLocaleString('ko-KR')
let crashAt=0,fallHeight=0,payDay,rentDay,W,mode=0,t=0,y=0,v=0,duck=false,dist=0,items=[],notes=[],next=1,balance,earned,spent,d=1,record=0,audio,on=true
try{record=Number(localStorage.noMoney)||0}catch{}
function resize(){W=game.width=Math.max(460,Math.round(game.clientWidth));game.height=230;ctx.imageSmoothingEnabled=false}
resize();addEventListener('resize',resize)
function beep(hz){
 if(!on||!window.AudioContext)return
 audio??=new AudioContext()
 const a=audio.createOscillator(),g=audio.createGain()
 a.frequency.value=hz;a.type='square';g.gain.value=.035;a.connect(g).connect(audio.destination);a.start();a.stop(audio.currentTime+.09)
}
sound.onclick=()=>{on=!on;sound.textContent=on?'♪ ON':'♪ OFF';sound.blur()}
function inExam(day){
 const {first,period,duration}=rules.exam
 return day>=first&&(day-first)%period<duration
}
function commentFor(n){
 return n<=0?'휴학을 고민합니다.':n<=10000?'엄마 뭐해?':n<=100000?'집에 쌀 있나?':n<=500000?'아껴 써야겠다.':n<1000000?'알바비 언제 들어오지?':'이번 달은 좀 살겠다.'
}
let study,gpa,reviewMessage
function studyDay(){
 const {loss,period}=rules.study
 study=Math.max(0,study-loss)
 if(d%period===0){
   const old=gpa
   gpa=Math.max(0,Math.min(4.5,gpa+(study>=80?.5:study<40?-.5:0)))
   reviewMessage='평가 결과 · '+(gpa>old?'학점 +0.5':gpa<old?'학점 −0.5':'학점 유지')
 }
}
function hud(){
 grade.textContent='학점 '+gpa.toFixed(1)+' / 4.5'+(gpa<1.5?' · 학사경고':'')
 fill.style.width=percent.textContent=study+'%'
 const remaining=rules.study.period-d%rules.study.period
 review.textContent=reviewMessage&&d%rules.study.period<2?reviewMessage:'평가 D−'+remaining+' · '+(study>=80?'상승권':study<40?'하락권':'유지권')
 mood.textContent=commentFor(balance)
 season.textContent=items.some(a=>a.wall&&a.n>0)?'알바비 +'+fmt(rules.payday.amount):(inExam(d)?'시험기간 · ':'')+'알바비 D−'+(payDay-d)
 const {amount}=rules.rent
 
 const left=rentDay-d
 rentInfo.textContent=items.some(a=>a.wall&&a.name==='월세')?'월세 벽 접근 중 · −'+fmt(amount)+'원':'월세 '+fmt(amount)+'원 · D−'+left
 day.textContent=String(d).padStart(3,'0');best.textContent=String(Math.max(record,d)).padStart(3,'0')
 cash.textContent='₩ '+fmt(balance)
}
function jump(restart=false){
 if(mode===2 && (restart!==true || performance.now()-crashAt<800))return
 if(mode!==1){
 resetReceipt();study=rules.study.initial;gpa=rules.study.gpa;reviewMessage="";academics.hidden=false;payDay=rules.payday.first;rentDay=rules.rent.first;mode=1;t=earned=spent=y=v=dist=0;d=next=1;balance=rules.initial;duck=false;items=[];notes=[]
 intro.hidden=end.hidden=start.hidden=true;statusLine.hidden=stats.hidden=false;touch.hidden=!matchMedia('(pointer:coarse)').matches&&!navigator.maxTouchPoints
 resize();hud();beep(550);return
 }
 if(!y&&!duck){v=640;y=.1;beep(700)}
}
function crouch(){duck=true;if(y)v=-850}
start.onclick=()=>jump(true);game.onpointerdown=up.onpointerdown=jump;down.onpointerdown=crouch
for(const e of ['pointerup','pointercancel','blur'])addEventListener(e,()=>duck=false)
onkeydown=e=>{
 if(mode===2&&e.code==='Enter'){e.preventDefault();if(!e.repeat)jump(true);return}
 if(!['Space','ArrowUp','ArrowDown'].includes(e.code))return
 e.preventDefault();if(!e.repeat)e.code==='ArrowDown'?crouch():jump()
}
onkeyup=e=>{if(e.code==='ArrowDown')duck=false}
function pay(name,n){
 if(n<0)logCost(name,-n)
 balance+=n;if(n>0)earned+=n;else spent-=n
 notes.unshift({text:name+' '+(n>0?'+':'')+fmt(n),time:t});beep(n>0?960:150);hud()
 if(balance<=0){
 crashAt=performance.now();fallHeight=y;mode=2;record=Math.max(record,d);try{localStorage.noMoney=record}catch{}
 academics.hidden=statusLine.hidden=stats.hidden=touch.hidden=true;end.hidden=start.hidden=false;start.textContent='↻  다시 살아가기  [Enter]'
 receipt(name,n)
 document.body.classList.remove('dark');items=[];notes=[];y=0
 }
}
function incomeIndex(){
 const weights=rules.incomeWeights.map((w,i)=>gpa<(rules.incomes[i][2]||0)?0:w)
 let draw=Math.random()*weights.reduce((a,b)=>a+b,0)
 return weights.findIndex(weight=>(draw-=weight)<0)
}
function runSpeed(seconds){
 const base=Math.min(310,(W-102)/1.45)
 const limit=(W-102)/.8
 return base+(limit-base)*(1-Math.exp(-seconds/75))
}
function tick(dt){
 t+=dt;const speed=runSpeed(t)
 dist+=speed*dt;v-=1880*dt;y=Math.max(0,y+v*dt);if(!y)v=0
 if(t>=d*rules.seconds){
  d++;studyDay()
 if(d===rentDay){ rentDay+=rules.rent.period
   items.push({x:W,h:0,name:'월세',n:-rules.rent.amount,wall:true})
   next=t+1.3
 }
 if(d===payDay){
   payDay+=rules.payday.period
   items.push({x:W,h:0,name:'아르바이트비',n:rules.payday.amount,wall:true})
   next=t+1.3
 }
 for(const [name,n,first,period] of rules.bills){
   if(d>=first&&(d-first)%period===0){
     items.push({x:W,h:0,name,n:-n,wall:true})
     next=t+1.3
   }
 }
 hud();document.body.classList.toggle('dark',d%20>=12)
 }
 const billTomorrow=rules.bills.some(([, ,first,period])=>d+1>=first&&(d+1-first)%period===0)
 if(t>=next && (Math.min(rentDay,payDay,billTomorrow?d+1:Infinity)-1)*rules.seconds-t>1){
 let plus=Math.random()<rules.incomeChance,list=plus?rules.incomes:rules.expenses
 const roll=Math.random()
 let i=plus?incomeIndex():roll<rules.cardChance?8:roll<rules.cardChance+rules.mealChance?9:[0,2,3,4,5,6,7,10,11][getRandomNum(0,8)]


 if(inExam(d)&&plus&&i===0&&Math.random()<rules.exam.shiftChance){
   plus=false
   list=rules.expenses
   i=[0,6,9][getRandomNum(0,2)]
 }
 const [name,value]=list[i]
 const n=Array.isArray(value)?value[getRandomNum(0,value.length-1)]:value
 if(!plus&&i===9) items.push({x:W+20,snack:inExam(d),meal:Math.random()<.5?[1,9]:[9,1]})
 else items.push({x:W+20,h:Math.random()<.45?(plus?88:38):0,name,n:plus?n:-n,gain:plus?0:list[i][2],id:plus?i+9:i>=10?i+7:i})
 next=t+getRandomNum(110,165)/100
 }
 const h=duck&&!y?29:58
 for(const a of items){
 a.x-=speed*dt
 if(a.meal){
   // 두 메뉴를 하나의 선택으로 처리한다. 서 있으면 위쪽 메뉴가 기본값이다.
   if(a.x+3<=102){
     const [menu,price]=rules.expenses[a.meal[duck&&!y?1:0]]
     a.x=-100
     pay(a.snack&&menu==='배달 음식'?'야식':menu,-price)
     if(mode!==1)return
   }
   continue
 }
 if(boxCompare({x:63,y:y,width:39,height:h},a.wall?{x:a.x,y:0,width:96,height:193}:{x:a.x+3,y:a.h,width:30,height:32})){
 if(a.gain)study=Math.min(100,study+a.gain)
 a.x=-100;a.wall=false;pay(a.name,a.n);if(mode!==1)return
 }
 }
 items=items.filter(a=>a.x>-60);notes=notes.filter(a=>t-a.time<1.35)
}
function draw(now){
 const c=ctx,night=document.body.classList.contains('dark')
 game.style.filter=night?'invert(1)':''
 c.clearRect(0,0,W,230);c.fillStyle='#212225'
 const rect=(x,y,w,h)=>c.fillRect(Math.round(x),y,w,h)
 c.save();c.globalAlpha=.27
 for(let i=0;i<4;i++){
 let x=(W*(i+.5)/4+W-dist*.09%W)%W,b=32+i*31%69
 if(night){rect(x,b,10,2);rect(x+4,b-4,2,10);continue}
 rect(x,b,50,2);rect(x+4,b-6,42,6);rect(x+12,b-12,23,6);rect(x+16,b-16,13,4)
 }
 c.restore();rect(0,193,W,2)
 for(let i=0;i<W+24;i+=12){let j=i+Math.floor(dist/12)*12;rect(i-dist%12,199+(j*17%19),2+j%7,2)}
 const elapsed=Math.max(0,now-crashAt),landing=Math.sqrt(fallHeight/0.0018)
 const height=mode===2?Math.max(0,fallHeight-.0018*elapsed*elapsed):y
 const frame=mode===0?(now%3000<150?1:0):mode===2?(elapsed<landing?4:elapsed<landing+110?0:elapsed<landing+240?7:8):y?4:(duck?5:2)+Math.floor(dist/32)%2
 if(mode===2){drawReceiptPose(frame,height);return}
 c.drawImage(hero,frame*32,0,32,32,46,129-Math.round(height),64,64)
 c.textAlign='center';c.font='bold '+(W<550?17:14)+'px sans-serif'
 for(const a of items){
 const x=Math.round(a.x)
 if(a.meal){
   const label=Math.max(56,Math.min(W-56,x+18))
   for(const [index,top,key] of [[a.meal[0],62,'↑'],[a.meal[1],157,'↓']]){
     const id=index===9?16:1
     const [menu,price]=rules.expenses[index]
     c.drawImage(icons,id*12,0,12,12,x,top,36,36)
     c.fillText(key+' '+(a.snack&&index===1?'야식':menu),label,top-28)
     c.fillText('-'+fmt(price),label,top-8)
   }
   rect(label-26,109,52,2)
   continue
 }
 const b=157-a.h
 if(a.wall){drawWall(c,x,a);continue}
 if(a.n>0){rect(x-2,b-2,40,40);c.save();c.fillStyle='white';rect(x,b,36,36);c.restore()}
 c.drawImage(icons,a.id*12,0,12,12,x,b,36,36)
 const label=Math.max(66,Math.min(W-66,x+18));if(a.gain)c.fillText('학업 +'+a.gain+'%',label,b-49);c.fillText(a.name,label,b-29,130);c.fillText((a.n>0?'+':'')+fmt(a.n),label,b-9)
 }
 c.textAlign='left';notes.slice(0,2).forEach((a,i)=>c.fillText(a.text,6,24+i*22))
}
let last=0
function loop(now){
 let dt=Math.min(.08,(now-last)/1000);last=now
 while(mode===1&&dt>0){tick(Math.min(dt,.008));dt-=.008}
 draw(now);requestAnimationFrame(loop)
}
requestAnimationFrame(loop)













