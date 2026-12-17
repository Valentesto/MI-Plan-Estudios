/* Renderizado de optativas, resumen, mapa, grilla y conexiones SVG. */
/* Normalización de nombres y catálogo de materias agrupadas en minors. */
const SM=new Set("de del la las el los y e en para a al o".split(" ")),UP=new Set("i ii iii ux moba fps".split(" "));
const fix=t=>t.toLowerCase().replace(/[^\s:,.]+/g,(w,i)=>UP.has(w)?w.toUpperCase():i>0&&SM.has(w)?w:w[0].toUpperCase()+w.slice(1));
const O={};OC.forEach(a=>O[a[0]]={n:fix(a[1]),p:a[2]?a[2].split(","):[]});
let ON={};try{ON=JSON.parse(localStorage.getItem("plan1621o")||"{}")||{}}catch(e){}
const oname=c=>O[c]?O[c].n:"";
const dn=c=>M[c][1]+(c.startsWith("OPT")&&ON[c]&&O[ON[c]]?" · "+oname(ON[c]):"");
let oq="";
const MN={"Biotecnología":"3.2.071 3.2.082 3.2.083 3.2.088 3.2.181","Comunicación digital":"2.8.042 4.3.014 4.3.016 4.3.027 4.3.040 4.8.130","Deportes electrónicos (e-sports)":"2.8.109 2.8.165 2.8.167 4.3.016 4.3.043","Derecho informático":"2.3.001 2.3.003 2.3.015 2.3.069 2.3.087 2.3.174","Desarrollo gerencial":"1.1.030 1.1.031 1.1.082 1.4.044 1.4.076","Electrónica":"3.3.067 3.3.068 3.3.069 3.3.124 3.3.125 3.3.126","Embebidos":"3.3.060 3.3.061 3.3.068 3.3.127","Emprendedurismo":"1.1.096 1.2.080 2.6.076 V1.1.146 V2.3.003","Gobierno digital":"2.1.149 2.1.153 2.1.154 2.5.011","Mecatrónica e Industria 4.0":"3.1.021 3.3.064 3.3.075 3.3.101 3.3.104 3.3.111","Medios digitales y entretenimiento":"2.6.055 2.8.038 4.8.001 4.8.070 4.8.082 4.8.087","Salud":"1.1.151 1.1.157 1.1.158 1.4.114 2.3.118 3.1.042 V3.1.017","Sistemas digitales":"3.3.060 3.3.061 3.3.068 3.3.127","Tecnología agropecuaria":"3.2.066 3.5.005 3.5.009 3.5.010 3.5.014"};
/* Estado de búsqueda y registro de las secciones de minors abiertas. */
let opn=new Set();
const app=document.getElementById("app");
/* Genera la tarjeta de una optativa con su botón para asignarla. */
function oc(c){const o=O[c],a=["OPT1","OPT2","OPT3"].find(s=>ON[s]==c),t=(c+" "+o.n).toLowerCase();
return `<div class="card ${a?"c":""}" data-o="${c}" data-t="${t}" style="${t.includes(oq)?"":"display:none"}"><div class="r"><span class="nm">${o.n}</span><button class="pill" data-pick="${c}">${a?M[a][1]:"Elegir"} ▾</button></div><div class="mt">${c} · 68 hs · ${o.p.length?"Corr.: "+o.p.map(p=>p+" "+(O[p]?O[p].n:M[p]?M[p][1]:"")).join(", "):"Sin correlativas"}</div></div>`}
/* Construye la vista de optativas: espacios elegidos, búsqueda y grupos. */
function opt(){const sl=["OPT1","OPT2","OPT3"],used=new Set();
let h='<div class="oslots">'+sl.map(s=>`<div class="card ${ON[s]?"c":""}"><div class="nm">${M[s][1]}</div><div class="mt">${ON[s]&&O[ON[s]]?oname(ON[s])+" · "+ON[s]:"Sin elegir"}</div></div>`).join("")+`</div><input id="os" type="search" placeholder="Buscar por nombre o código…" value="${oq}">`;
Object.keys(MN).forEach(k=>{const l=MN[k].split(" ");l.forEach(c=>used.add(c));const n=l.filter(c=>sl.some(s=>ON[s]==c)).length;
h+=`<details class="mn" data-m="${k}" ${opn.has(k)?"open":""}><summary>${k} <span class="hint">· ${l.length} materias${n?" · "+n+(n>1?" elegidas":" elegida"):""}</span></summary><div class="ogrid">${l.map(oc).join("")}</div></details>`});
return h+`<div class="mn2"><h2>Otras optativas</h2><div class="ogrid">${Object.keys(O).filter(c=>!used.has(c)).map(oc).join("")}</div></div>`}
function applyOq(){app.querySelectorAll("details.mn").forEach(d=>{const v=[...d.querySelectorAll("[data-o]")].some(x=>x.style.display!="none");d.style.display=v?"":"none";d.open=oq?v:opn.has(d.dataset.m)});
const r=app.querySelector(".mn2");if(r)r.style.display=[...r.querySelectorAll("[data-o]")].some(x=>x.style.display!="none")?"":"none"}
app.addEventListener("click",e=>{const s=e.target.closest("details.mn>summary");if(!s)return;const d=s.parentElement;setTimeout(()=>{d.open?opn.add(d.dataset.m):opn.delete(d.dataset.m)},0)});

/* ========================================================================== */
/* VISTAS: resumen de avance, mapa de correlativas y grilla por cuatrimestre. */
/* ========================================================================== */
const tl=(t,s,l,big)=>`<div class="ttl ${big?"big":""}"><span>${t}<br><small>${s}</small></span><span>${l.filter(c=>st(c[0])=="a").length} de ${l.length} materias aprobadas</span></div>`;
const T1=()=>C.filter(c=>c[3]<3||c[3]==3&&c[4]==1);
function summary(){const n={a:0,f:0,c:0,p:0,d:0};C.forEach(c=>{n[st(c[0])]++;if(avail(c[0]))n.d++});
document.getElementById("h1").textContent=`Llevás ${n.a} de ${C.length} materias`;
document.getElementById("sb").textContent=`Te faltan ${C.length-n.a} para recibirte`;
document.getElementById("pc").innerHTML=Math.round(n.a/C.length*100)+"<small>%</small>";
document.getElementById("yrs").innerHTML=[1,2,3,4,5].map(y=>`<div class="yg"><h2>${y}.º año</h2><div class="dots">${C.filter(c=>c[3]==y).map(c=>`<i class="o ${kind(c[0])}" title="${c[1]}"></i>`).join("")}</div></div>`).join("");
const chip=(k,v,l)=>`<span class="chip"><i class="o ${k}"></i><b>${v}</b> ${l}</span>`;
document.getElementById("lg").innerHTML=chip("a",n.a,"aprobadas")+chip("f",n.f,"pend. de final")+chip("c",n.c,"cursando")+chip("p",n.p,"pendientes")+chip("d",n.d,"disponibles")}
function map(){let h='<div class="sc"><div class="map" id="mp"><svg id="sv"></svg>';
for(let y=1;y<=5;y++){h+=`<div class="yb"><h2>${y}.º año</h2><div class="cc">`;
for(let q=1;q<=2;q++){h+=`<div class="col"><h3>${q}.º cuatrimestre</h3>${C.filter(c=>c[3]==y&&c[4]==q).map(c=>card(c[0])).join("")}`;
if(y==3&&q==1)h+=`<div class="ttl"><span>Título intermedio<br><small>Analista en Informática</small></span></div>`;
if(y==5&&q==2)h+=`<div class="ttl big"><span>Título<br><small>Ingeniero en Informática</small></span></div>`;
h+=`</div>`}
h+=`</div></div>`}
return h+"</div></div>"}
function grid(){let h="";for(let y=1;y<=5;y++){h+=`<details class="yr" open><summary><h2 style="display:inline">${y}.º año</h2></summary><div class="cols">`;
for(let q=1;q<=2;q++)h+=`<div class="col"><h3>${q}.º cuatrimestre</h3>${C.filter(c=>c[3]==y&&c[4]==q).map(c=>card(c[0])).join("")}</div>`;
h+="</div>";if(y==3)h+=tl("Título intermedio: Analista en Informática","Al completar 3.º año, 1.er cuatrimestre",T1());
if(y==5)h+=tl("Título: Ingeniero en Informática","Al completar todo el plan",C,1);h+="</details>"}return h}
/* Dibuja las conexiones entre correlativas cuando se muestra el mapa. */
let view="map";
function edges(){const mp=document.getElementById("mp");if(!mp)return;const sv=document.getElementById("sv"),b=mp.getBoundingClientRect();let d="";
C.forEach(c=>c[5].forEach(p=>{const A=mp.querySelector(`[data-c="${p}"]`),B=mp.querySelector(`[data-c="${c[0]}"]`);if(!A||!B)return;
const r=A.getBoundingClientRect(),s=B.getBoundingClientRect(),x1=r.right-b.left,y1=r.top+r.height/2-b.top,x2=s.left-b.left,y2=s.top+s.height/2-b.top,k=Math.max(30,(x2-x1)/2);
d+=`<path class="e" data-a="${p}" data-b="${c[0]}" d="M${x1},${y1} C${x1+k},${y1} ${x2-k},${y2} ${x2},${y2}"/>`}));sv.innerHTML=d}
/* Actualiza el contenido visible y el resumen luego de cada cambio. */
function render(){app.innerHTML=view=="map"?map():view=="opt"?opt():grid();summary();if(view=="opt")applyOq();if(view=="map")requestAnimationFrame(edges)}
function focus(c){document.body.classList.toggle("focus",!!c);if(!c)return;const r=rel(c);
app.querySelectorAll(".card").forEach(e=>{const k=e.dataset.c;e.classList.toggle("on",r.has(k));e.classList.toggle("me",k==c)});
app.querySelectorAll("path.e").forEach(e=>e.classList.toggle("hot",r.has(e.dataset.a)&&r.has(e.dataset.b)))}
app.addEventListener("mouseover",e=>{const t=e.target.closest(".card");focus(t?t.dataset.c:null)});
app.addEventListener("mouseleave",()=>focus(null));
