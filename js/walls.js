function drawWall(c,x,a){
 const ink='#212225',paper='#fff'
 c.save()
 c.translate(x,0)
 function box(x,y,w,h,color=ink){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function stamp(rows,left,top,size){
   rows.forEach((line,j)=>[...line].forEach((ch,i)=>{if(ch==='#')box(left+i*size,top+j*size,size,size,paper)}))
 }
 box(0,0,96,193)
 if(a.name==='월세'){
   for(let j=0;j<16;j++){
     box(0,j*12,96,1,paper)
     for(let i=0;i<4;i++)box(i*24+12*(j%2),j*12,1,12,paper)
   }
   for(const col of [11,55]){
     box(col-3,10,36,42)
     box(col,14,30,32,paper);box(col+13,14,4,32);box(col,28,30,4)
     box(col-2,48,34,3,paper)
   }
   box(24,131,48,62);box(28,135,40,58,paper);box(32,139,32,54)
   box(54,163,6,6,paper);box(42,146,12,3,paper)
 }else if(a.name==='관리비'){
   box(2,0,92,193,paper)
   for(const col of [8,70]){
     box(col,0,18,193);box(col+4,0,4,193,paper)
     for(const top of [9,43,136,174]){box(col-4,top,26,10);box(col,top+3,18,2,paper)}
   }
   box(17,23,60,12);box(17,151,60,12)
   box(32,9,32,40);box(28,14,40,30)
   stamp(['..#####..','.##...##.','##....###','#....##.#','#...##..#','#.......#','.#######.'],30,15,4)
   box(32,141,32,32)
   stamp(['...##...','..####..','.######.','########','##.#####','.######.','..####..'],32,142,4)
 }else if(a.name==='통신비'){
   box(3,0,90,193,paper)
   box(8,0,80,193)
   stamp(['....#######....','..##.......##..','.#...#####...#.','#..##.....##..#','..#...###...#..','....##...##....','.......#.......','......###......','.......#.......','......###......'],11,6,5)
   for(let i=0;i<5;i++)box(16+i*14,173-i*10,9,11+i*10,paper)
 }else if(a.n>0){
   for(const top of [12,144]){
     box(6,top,84,36,paper);c.fillStyle=ink;c.font='bold 25px monospace';c.fillText('₩',48,top+27)
   }
 }else{
   for(let top=6;top<190;top+=12)box(12,top,72,3,paper)
 }
 box(0,57,96,73);box(3,60,90,67,paper)
 c.fillStyle=ink;c.font='bold 22px sans-serif';c.fillText(a.n>0?'알바비':a.name,48,88,84)
 c.font='bold 17px monospace';c.fillText((a.n>0?'+':'-')+fmt(Math.abs(a.n)),48,114,86)
 c.restore()
}
