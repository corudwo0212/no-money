function sheet(count,size,draw){
 const c=document.createElement('canvas'); c.width=count*size;c.height=size
 const g=c.getContext('2d')
 for(let i=0;i<count;i++){
 draw(i,(x,y,w,h,k='#212225')=>{g.fillStyle=k;g.fillRect(i*size+x,y,w,h)})
 }
 return c
}
const hero=sheet(9,32,(i,r)=>{
 const seated=i===8
 const gray='#797b80',light='#ddd',white='#fff'
 const duck=i===5||i===6,step=i===2||i===5?-1:i===3||i===6?1:0
 function box(x,y,w,h,c=gray){
 r(x+1,y,w-2,h);r(x,y+1,w,h-2);r(x+1,y+1,w-2,h-2,c)
 }
 box(3,25,12,4);box(1,22,6,6,light)
 if(seated){box(9,22,17,10);box(14,24,9,7,light);box(7,26,7,6);box(22,26,8,6)}else for(let d of [-1,1])box(16+d*(3+Math.abs(step)),26-(step===d||i===4?2:0),6,6)
 if(!seated)box(10,duck?24:18,17,duck?6:11);if(!duck&&!seated)box(14,18,9,10,light)
 function f(x,y,w,h,c){let a=duck?16+Math.floor(y*.55):y+(seated?6:i===7?3:step===1?1:0)
 r(x,a,w,duck?Math.max(1,Math.floor((y+h)*.55)+16-a):h,c)}
 for(let y=4;y<22;y++){
 let edge=[6,3,2,1,1,1,1,1,1,0,0,0,0,0,1,2,4,7][y-4]
 f(6+edge,y,25-edge*2,1)
 if(y>4&&y<21)f(7+edge,y,23-edge*2,1,gray)
 }
 for(let x of [11,24]){
 f(x,0,3,7);f(x-1,2,5,3);f(x+1,1,1,5,light)
 f(x+2,11,2,2,white);f(x+2,14,2,i===1||seated?1:3)
 f(x,17,4,1,light)
 if(i===7){f(x+1,14,4,1);f(x+1,16,4,1)}
 }
 if(seated){f(14,15,1,3,white);f(26,15,1,3,white);f(18,19,1,1);f(23,19,1,1)}
 f(18,16,1,1);f(22,16,1,1);f(19,18,4,1)
})
const icons=sheet(19,12,(i,r)=>{
 const rows=[
 '3fc/7fe/000/3fc/204/3fc/3fc/3fc/108/1f8',
 '0f0/108/3fc/204/264/2f4/264/204/204/3fc',
 '0e0/0a0/0a0/1f0/1f0/110/150/110/1f0/1f0',
 '000/7fe/402/5fa/492/5fa/492/7fe/000',
 '000/39c/7fe/fff/fff/7fe/3fc/1f8/0f0/060',
 '404/64c/358/1f0/0e0/1f0/318/60c/406',
 '1fe/102/7e2/422/5a2/422/5be/420/7e0',
 '0f0/108/108/7fe/402/492/462/402/402/7fe',
 '000/7fe/402/7fe/7fe/402/5c2/402/7fe',
 '198/198/1f8/1f8/3fc/7fe/66e/66e/7fe/7fe',
 '000/fff/c03/a05/909/891/861/801/fff',
 '7fe/402/5fa/402/5fa/402/462/4f2/7fe/090',
 '000/fff/c03/861/8f1/8f1/861/c03/fff',
 '3fc/7fe/5fa/5fa/3fc/0f0/060/060/1f8/3fc',
 '0f0/198/324/264/2f4/264/264/324/198/0f0',
 '198/0f0/1f8/0f0/3fc/79e/70e/79e/7fe/3fc',
 '090/120/090/000/1f8/3fc/fff/402/204/1f8/0f0',
 'fff/801/fff/891/909/891/801/fff/060/1f8',
 '79e/861/861/b6d/861/b6d/861/861/79e/060'
 ][i]
 rows.split('/').forEach((v,y)=>{for(let x=0;x<12;x++)if(parseInt(v,16)&(2048>>x))r(x,y+1,1,1)})
})
const letters={N:[17,25,29,21,23,19,17],O:[14,17,17,17,17,17,14],M:[17,27,31,21,17,17,17],E:[31,16,16,30,16,16,31],Y:[17,17,17,10,4,4,4]}
logo.width=184
Array.from('NO MONEY').forEach((ch,i)=>letters[ch]?.forEach((v,y)=>{for(let x=0;x<5;x++)if(v&(16>>x))logo.getContext('2d').fillRect(i*23+x*4,y*4,4,4)}))



