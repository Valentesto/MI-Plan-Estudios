/* Panel de notas, planificación por períodos y persistencia local. */
/* ANOTADOR: períodos disponibles, selección de materias y datos persistidos. */
const SL={v:"Verano inicio de año",1:"1.er cuatrimestre",mri1:"MRI 1.er cuatrimestre",2:"2.º cuatrimestre",mri2:"MRI 2.º cuatrimestre"},SO=["v","1","mri1","2","mri2"];
let P={},CF={nb:false},py=2027,ps="1";
try{P=JSON.parse(localStorage.getItem("plan1621p")||"{}");CF=Object.assign(CF,JSON.parse(localStorage.getItem("plan1621cf")||"{}"))}catch(e){}
{const Q={};Object.keys(P).forEach(k=>{const[y,t]=k.split("|"),n=({mri:"v",v1:"v",v2:"v"})[t]||t,kk=y+"|"+n;Q[kk]=(Q[kk]||[]).concat(P[k])});P=Q}
const sv=()=>{try{localStorage.setItem("plan1621p",JSON.stringify(P));localStorage.setItem("plan1621cf",JSON.stringify(CF))}catch(e){}};
const esc=t=>String(t||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nb=document.getElementById("nb"),key=()=>py+"|"+ps;
let pk=null;
app.addEventListener("input",e=>{if(e.target.id=="os"){oq=e.target.value.toLowerCase();app.querySelectorAll("[data-o]").forEach(x=>x.style.display=x.dataset.t.includes(oq)?"":"none");applyOq()}});
app.addEventListener("click",e=>{const p=e.target.closest("[data-pick]");if(!p)return;e.stopPropagation();pk=p.dataset.pick;
menu.innerHTML=["OPT1","OPT2","OPT3"].map(s=>`<button data-s="${s}" class="${ON[s]==pk?"cur":""}">${M[s][1]}${ON[s]&&ON[s]!=pk&&O[ON[s]]?" (reemplaza a "+oname(ON[s])+")":""}</button>`).join("")+'<button data-s="">Quitar de mis optativas</button>';
const r=p.getBoundingClientRect();menu.style.display="block";menu.style.left=Math.max(8,Math.min(r.left+scrollX,innerWidth-menu.offsetWidth-8))+"px";menu.style.top=(r.bottom+scrollY+4)+"px"});
menu.addEventListener("click",e=>{const b=e.target.closest("[data-s]");if(!b)return;const s=b.dataset.s;
Object.keys(ON).forEach(k=>{if(ON[k]==pk)delete ON[k]});if(s)ON[s]=pk;
try{localStorage.setItem("plan1621o",JSON.stringify(ON))}catch(x){}menu.style.display="none";render();nbv()});
const pks=()=>Object.keys(P).filter(k=>P[k].length).sort((a,b)=>{const[x,p]=a.split("|"),[z,q]=b.split("|");return x-z||SO.indexOf(p)-SO.indexOf(q)});
function nbr(){const L=P[key()]||[],hrs=L.reduce((a,e)=>a+M[e.c][2],0);
let o='<option value="">+ Agregar materia…</option>';
for(let y=1;y<=5;y++)for(let q=1;q<=2;q++){const g=C.filter(c=>c[3]==y&&c[4]==q&&!"af".includes(st(c[0]))&&!L.some(e=>e.c==c[0]));
if(g.length)o+=`<optgroup label="${y}.º año ${q}.º cuat.">`+g.map(c=>`<option value="${c[0]}">${code(c[0])||"Opt."} · ${dn(c[0])}${st(c[0])=="c"?" (cursando)":""}</option>`).join("")+"</optgroup>"}
nb.innerHTML=`<div class="hd"><h2>Notas</h2><button class="x" id="nbx" aria-label="Cerrar">×</button></div>
<div class="two"><select id="py">${[2025,2026,2027,2028,2029,2030,2031,2032].map(y=>`<option ${y==py?"selected":""}>${y}</option>`).join("")}</select><select id="ps">${SO.map(k=>`<option value="${k}" ${k==ps?"selected":""}>${SL[k]}</option>`).join("")}</select></div>
<select id="ad">${o}</select>
${L.map((e,i)=>{const m=M[e.c];return `<div class="en"><div class="r"><b class="nm">${dn(e.c)}</b><button class="x" data-rm="${i}" aria-label="Quitar">×</button></div><div class="mt">${code(e.c)||"Optativa"} · ${m[2]} hs · ${m[3]}.º año</div></div>`}).join("")||'<p class="hint">Todavía no anotaste materias en este período.</p>'}
<p class="hint"><b>${L.length}</b> materias · <b>${hrs}</b> hs</p>
<h2 style="font-size:15px;margin-top:12px">Mi recorrido</h2><div class="rc">${pks().map(k=>{const[y,s2]=k.split("|");return `<button data-go="${k}" class="${k==key()?"cur":""}">${y} ${SL[s2]} (${P[k].length})</button>`}).join("")||'<span class="hint">Vacío por ahora.</span>'}</div>`}
function ftr(){const k=pks();document.getElementById("ft").innerHTML=k.length?'<h2 style="font-size:16px;margin:0 0 8px">Mi plan por período</h2><div class="fl">'+k.map(x=>{const[y,t]=x.split("|"),L=P[x];return `<div class="fi"><b>${y} · ${SL[t]}</b> <span class="hint">${L.length} mat. · ${L.reduce((a,e)=>a+M[e.c][2],0)} hs</span><div>${L.map(e=>dn(e.c)).join(" · ")}</div></div>`}).join("")+"</div>":""}
function nbv(){document.body.classList.toggle("nbo",CF.nb);document.getElementById("tbn").setAttribute("aria-pressed",CF.nb);if(CF.nb)nbr();ftr();if(view=="map")requestAnimationFrame(edges)}
document.getElementById("cfg").onclick=e=>{e.stopPropagation();const p=document.getElementById("cp");p.classList.toggle("on");p.style.top=(e.target.getBoundingClientRect().bottom+scrollY+6)+"px"};
document.getElementById("cp").onclick=e=>e.stopPropagation();
document.addEventListener("click",()=>document.getElementById("cp").classList.remove("on"));
document.getElementById("tbn").onclick=()=>{CF.nb=!CF.nb;sv();nbv()};
nb.addEventListener("change",e=>{const t=e.target;
if(t.id=="py"){py=+t.value;nbr()}else if(t.id=="ps"){ps=t.value;nbr()}
else if(t.id=="ad"&&t.value){(P[key()]=P[key()]||[]).push({c:t.value,n:"",t:""});sv();nbr();ftr()}});
nb.addEventListener("input",e=>{const t=e.target;if(t.dataset.f){P[key()][+t.dataset.i][t.dataset.f]=t.value;sv()}});
nb.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;
if(t.id=="nbx"){CF.nb=false;sv();nbv()}
else if(t.dataset.rm!==undefined){P[key()].splice(+t.dataset.rm,1);sv();nbr();ftr()}
else if(t.dataset.go){[py,ps]=t.dataset.go.split("|");py=+py;nbr()}});
