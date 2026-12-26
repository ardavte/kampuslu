// Kampüs kapısı levhası: YTÜ yerine İTÜ
function kapiLevha(){const q=PK.kampus_kapisi;if(!q||q.itu)return;const c=cv(q.w,q.h),g=c.getContext('2d');g.drawImage(q.img,q.x,q.y,q.w,q.h,0,0,q.w,q.h);
 g.fillStyle='#12386b';g.fillRect(31,13,42,13);g.fillStyle='#ffefb8';const H=[['.1.','...','.1.','.1.','.1.'],['111','.1.','.1.','.1.','.1.'],['1.1','...','1.1','1.1','111']];
 H.forEach((h,k)=>h.forEach((s,y)=>[...s].forEach((v,x)=>{if(v=='1')g.fillRect(41+k*8+x*2,15+y*2,2,2)})));
 PK.kampus_kapisi={img:c,x:0,y:0,w:q.w,h:q.h,zy:q.zy,itu:1}}
