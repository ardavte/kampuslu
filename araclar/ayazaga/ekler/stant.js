// Ayazağa: stantlar MED Çimleri'nde sıra sıra (her stant 4 kare, önünde yürüme payı)
function klAssign(){const ord={bilim:0,kariyer:1,spor:2,kultur:3,toplum:4},Y=[];
 const cim=(x,y)=>{const i=x+y*GW,t=T[i];return t>=1&&t<=4&&BI[i]<0};
 for(let y=652;y<=712;y+=8)for(let x=732;x<=850;){let ok=true;for(let yy=y-3;yy<=y+1&&ok;yy++)for(let xx=x-1;xx<=x+4;xx++)if(!cim(xx,yy)){ok=false;break}if(ok){Y.push({x,y});x+=5}else x++}
 const ids=KULUP.map((k,i)=>i).sort((a,b)=>ord[KULUP[a][3]]-ord[KULUP[b][3]]||a-b);
 return ids.slice(0,Y.length).map((k,j)=>({k,x:Y[j].x,y:Y[j].y}))}
