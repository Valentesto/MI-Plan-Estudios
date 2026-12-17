/* Estado de materias, notas y reglas de disponibilidad y correlatividades. */
/* Recupera del navegador los estados que el usuario guardó previamente. */
try{Object.assign(S,JSON.parse(localStorage.getItem("plan1621b")||"{}"))}catch(e){}
/* Traducciones de estado y reglas de disponibilidad/correlatividad. */
const LB={a:"Aprobada",f:"Pend. de final",c:"Cursando",p:"Pendiente"};
const st=c=>S[c]||"p";
const sp=c=>c.startsWith("OPT")||c=="PPS06"||c=="3.4.100";
const avail=c=>st(c)=="p"&&!sp(c)&&M[c][5].every(p=>"af".includes(st(p)));
const kind=c=>avail(c)?"d":st(c);
const walk=(c,m,s=new Set)=>{(m[c]||[]).forEach(x=>{if(!s.has(x)){s.add(x);walk(x,m,s)}});return s};
const PR=Object.fromEntries(C.map(c=>[c[0],c[5]]));
const rel=c=>new Set([c,...walk(c,PR),...walk(c,K)]);
const code=c=>c.startsWith("OPT")?"":c;
/* Plantilla de cada tarjeta de materia y el control para cambiar su estado. */
const card=c=>{const m=M[c],k=st(c),sx=c.startsWith("OPT")?" · Optativa":c=="PPS06"||c=="3.4.100"?" · Hab. especial":"";return `<div class="card ${k} ${avail(c)?"d":""} ${c.startsWith("OPT")?"x":""}" data-c="${c}"><div class="r"><span class="nm">${dn(c)}</span><button class="pill" data-st="${c}">${LB[k]}${N[c]&&k=="a"?" · "+N[c]:""} ▾</button></div><div class="mt">${code(c)}${code(c)?" · ":""}${m[2]} hs${m[5].length?" · Corr.: "+m[5].join(", "):""}${sx}</div></div>`};
