// deno-fmt-ignore-file
// 1.1
document.body.innerText.trim().split("\n").map(Number).reduce((a,c)=>a.set(c,(a.get(c)??0)+1),new Map()).entries().toArray().sort((a,b)=>b[1]-a[1]).slice(0,3).reduce((a,c)=>a*c[0],1)
// 1.2
document.body.innerText.trim().split("\n").map(Number).reduce((a,c)=>a.set(c,(a.get(c)??0)+1),new Map()).entries().toArray().sort((a,b)=>a[1]-b[1]).slice(0,3).reduce((a,c)=>a*c[0],1) 
// 2.1
document.body.innerText.trim().split("").reduce(([i,a],c)=>["roygbv".indexOf(c),a+(("roygbv".indexOf(c)-i+6)%6||6)],[0,0])[1] 
// 2.2
document.body.innerText.trim().split("").sort((a,b)=>"rvbgyo".indexOf(a)-"rvbgyo".indexOf(b)).reduce(([i,a],c)=>["roygbv".indexOf(c),a+(("roygbv".indexOf(c)-i+6)%6||6)],[0,0])[1] 
// 3.1
document.body.innerText.trim().split("\n").flatMap((r,ri)=>r.split("").map((v,ci)=>v==="#"?[ri,ci]:null)).filter(Boolean).map((c1,i,a)=>a.slice(i+1).filter(c2=>c1[0]===c2[0]&&a.some(c3=>c3[1]===c1[1]&&c3[0]-c1[0]===c2[1]-c1[1])&&a.some(c4=>c4[1]===c2[1]&&c4[0]-c2[0]===c2[1]-c1[1])).length).reduce((a,c)=>a+c,0)
// 3.2
document.body.innerText.trim().split("\n").flatMap((r,ri)=>r.split("").map((v,ci)=>v==="#"?[ri,ci]:null)).filter(Boolean).map((c1,i,a)=>a.slice(i+1).filter(c2=>a.some(c3=>c3[0]===c1[0]+c1[1]-c2[1]&&c3[1]===c1[1]+c2[0]-c1[0])&&a.some(c4=>c4[0]===c2[0]+c1[1]-c2[1]&&c4[1]===c2[1]+c2[0]-c1[0])).length).reduce((a,c)=>a+c,0)/2
