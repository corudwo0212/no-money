const groups={
 '주거비':['월세','관리비'],
 '통신비':['통신비'],
 '식비':['커피','배달 음식','학식','야식'],
 '학업비':['과제 재료비','출력비','프로그램 구독료','전공 서적','등록금'],
 '기타 생활비':[]
}
let totals,charges,portrait
function resetReceipt(){
 totals=Object.fromEntries(Object.keys(groups).map(k=>[k,0]))
 charges=new Map()
 document.body.classList.remove('finished')
 portrait=null
}
function category(name){
 return Object.keys(groups).find(k=>groups[k].includes(name))||'기타 생활비'
}
function logCost(name,cost){
 totals[category(name)]+=cost
 charges.set(name,(charges.get(name)||0)+cost)
}
function closingLine(name){
 if(gpa<1.5)return '생활비를 지키느라 학점을 잃었다.'
 if(name==='등록금')return '한 학기를 버텼더니 다음 학기가 찾아왔다.'
 if(gpa>=4)return '성적은 좋았지만 잔고는 그렇지 않았다.'
 if(category(name)==='학업비')return '공부에도 돈이 필요했다.'
 if(category(name)==='식비')return '먹고살려고 달렸는데, 먹다가 끝났다.'
 return ({월세:'숨만 쉬어도 돈이 나간다.',관리비:'불을 꺼도 관리비는 나온다.',통신비:'데이터보다 잔고가 먼저 바닥났다.'})[name]||'다음 알바비가 들어오기엔 너무 이른 날이었다.'
}
function receipt(name,n){
 document.body.classList.add('finished')
 const row=(key,val)=>'<div class="entry"><span>'+key+'</span><b>'+val+'</b></div>'
 const won=num=>(num<0?'−':'')+fmt(Math.abs(num))+'원'
 const largest=[...charges].sort((a,b)=>b[1]-a[1])[0]
 end.innerHTML='<div class="result"><canvas id="pose" width="96" height="108"></canvas><div><h2>NO MONEY</h2>잔액이 부족합니다.</div></div>'+
 '<h3>생활비 결산서</h3><div class="summary">생존 '+d+'일　BEST '+record+'일　학점 '+gpa.toFixed(1)+'/4.5</div>'+
 row('초기 생활비',won(rules.initial))+row('총수입','+'+won(earned))+
 '<div class="expenses">'+Object.entries(totals).map(([k,v])=>row(k,won(-v))).join('')+'</div>'+
 row('총지출',won(-spent))+'<div class="net">'+row('최종 잔고',won(balance))+'</div>'+
 row('최대 지출',largest[0]+' · '+won(largest[1]))+row('마지막 지출',name+' · '+won(-n))+
 '<div class="quote">“'+closingLine(name)+'”</div>'
 portrait=document.getElementById('pose').getContext('2d')
 portrait.imageSmoothingEnabled=false
}
function drawReceiptPose(frame,height){
 portrait.clearRect(0,0,96,108)
 portrait.drawImage(hero,frame*32,0,32,32,0,12-Math.round(height*.22),96,96)
}
