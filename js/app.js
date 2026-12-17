/* Eventos de interfaz, importación y exportación, e inicio de la aplicación. */
/* INTERACCIONES: resaltado, menús de estado y cambio entre vistas. */
const menu=document.getElementById("menu");let cur=null;
app.addEventListener("click",e=>{const p=e.target.closest("[data-st]");if(!p)return;e.stopPropagation();cur=p.dataset.st;
menu.innerHTML=Object.keys(LB).map(k=>`<button data-k="${k}" class="${st(cur)==k?"cur":""}"><i class="o ${k}"></i>${LB[k]}</button>`).join("");
const r=p.getBoundingClientRect();menu.style.display="block";menu.style.left=Math.max(8,Math.min(r.left+scrollX,innerWidth-menu.offsetWidth-8))+"px";menu.style.top=(r.bottom+scrollY+4)+"px"});
menu.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b)return;S[cur]=b.dataset.k;try{localStorage.setItem("plan1621b",JSON.stringify(S))}catch(x){}menu.style.display="none";focus(null);render()});
document.addEventListener("click",()=>menu.style.display="none");
document.addEventListener("keydown",e=>{if(e.key=="Escape")menu.style.display="none"});
document.querySelectorAll(".tabs [data-v]").forEach(b=>b.onclick=()=>{view=b.dataset.v;document.querySelectorAll(".tabs [data-v]").forEach(x=>x.setAttribute("aria-pressed",x==b));focus(null);render()});
addEventListener("resize",()=>{if(view=="map")edges()});
/* IMPORTAR / EXPORTAR: copia de seguridad de estados, notas y planificación. */
const msg=t=>document.getElementById("msg").textContent=t;
document.getElementById("exp").onclick=()=>{const d={app:"plan-1621",version:1,exportedAt:new Date().toISOString(),states:S,notas:N,planner:P,optNames:ON};
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,1)],{type:"application/json"}));a.download="mi-plan-1621-datos.json";document.body.appendChild(a);a.click();a.remove();msg("Archivo descargado.")};
document.getElementById("imp").onclick=()=>document.getElementById("fi").click();
document.getElementById("fi").onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();
r.onload=()=>{try{const d=JSON.parse(r.result);if(d.app!="plan-1621"||typeof d.states!="object")throw 0;
Object.keys(S).forEach(k=>delete S[k]);Object.keys(d.states).forEach(k=>{if(M[k]&&"afcp".includes(d.states[k]))S[k]=d.states[k]});
if(d.notas&&typeof d.notas=="object"){Object.keys(N).forEach(k=>delete N[k]);Object.keys(d.notas).forEach(k=>{if(M[k])N[k]=d.notas[k]})}
P=d.planner&&typeof d.planner=="object"?d.planner:{};ON={};if(d.optNames&&typeof d.optNames=="object")Object.keys(d.optNames).forEach(k=>{if(/^OPT[123]$/.test(k)&&O[d.optNames[k]])ON[k]=d.optNames[k]});
try{localStorage.setItem("plan1621o",JSON.stringify(ON))}catch(x){}
try{localStorage.setItem("plan1621b",JSON.stringify(S))}catch(x){}sv();render();nbv();msg("Datos importados.")}catch(x){msg("El archivo no es válido.")}};
r.readAsText(f);e.target.value=""};
render();nbv();
