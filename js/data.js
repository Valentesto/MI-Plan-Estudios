/* Datos del plan, estados de ejemplo y catálogos de optativas y minors. */
/* ========================================================================== */
/* DATOS DEL PLAN: código, nombre, horas, año, cuatrimestre y correlativas.    */
/* ========================================================================== */
const C=[
["3.4.069","Fundamentos de Informática",68,1,1,[]],["3.4.164","Sistemas de Información I",68,1,1,[]],["2.1.002","Pensamiento Crítico y Comunicación",68,1,1,[]],["3.4.043","Teoría de Sistemas",68,1,1,[]],["3.1.050","Elementos de Álgebra y Geometría",85,1,1,[]],
["3.4.071","Programación I",68,1,2,["3.4.069"]],["3.3.121","Sistemas de Representación",34,1,2,[]],["3.2.178","Fundamentos de Química",68,1,2,[]],["3.4.072","Arquitectura de Computadores",68,1,2,[]],["3.1.024","Matemática Discreta",68,1,2,[]],["3.1.051","Álgebra",85,1,2,["3.1.050"]],
["3.4.074","Programación II",68,2,1,["3.4.071"]],["3.4.207","Sistemas de Información II",68,2,1,["3.4.164"]],["3.4.075","Sistemas Operativos",68,2,1,["3.4.072"]],["3.1.052","Física I",119,2,1,["3.1.051"]],["3.1.053","Cálculo I",102,2,1,[]],
["3.4.077","Programación III",68,2,2,["3.4.074"]],["3.4.208","Paradigma Orientado a Objetos",68,2,2,["3.4.071"]],["3.4.078","Fundamentos de Telecomunicaciones",68,2,2,[]],["3.4.209","Ingeniería de Datos I",68,2,2,["3.1.024"]],["3.1.054","Cálculo II",102,2,2,["3.1.053"]],
["3.4.210","Proceso de Desarrollo de Software",68,3,1,["3.4.208"]],["3.4.211","Seminario de Integración Profesional",118,3,1,["3.4.074","3.4.207","3.4.209"]],["3.4.212","Teleinformática y Redes",68,3,1,["3.4.078"]],["3.4.213","Ingeniería de Datos II",68,3,1,["3.4.209"]],["3.1.049","Probabilidad y Estadística",68,3,1,["3.1.053"]],["2.4.216","Examen de Inglés",0,3,1,[]],
["3.4.082","Aplicaciones Interactivas",68,3,2,["3.4.208"]],["3.4.214","Ingeniería de Software",68,3,2,["3.4.207"]],["3.1.055","Física II",119,3,2,["3.1.052"]],["3.4.215","Teoría de la Computación",102,3,2,["3.1.024","3.4.077"]],["3.1.056","Estadística Avanzada",68,3,2,["3.1.049"]],
["3.4.216","Desarrollo de Aplicaciones I",108,4,1,["3.4.210"]],["3.4.089","Dirección de Proyectos Informáticos",68,4,1,["3.4.207"]],["3.4.217","Ciencia de Datos",68,4,1,["3.1.049","3.4.213"]],["3.4.092","Seguridad e Integridad de la Información",68,4,1,["3.4.212"]],["3.1.025","Modelado y Simulación",68,4,1,["3.1.054"]],
["OPT1","Optativa I",68,4,2,[]],["3.4.218","Desarrollo de Aplicaciones II",168,4,2,["3.4.082","3.4.210"]],["3.4.086","Evaluación de Proyectos Informáticos",68,4,2,["3.1.049"]],["3.4.096","Inteligencia Artificial",68,4,2,["3.1.056"]],["3.4.219","Tecnología y Medio Ambiente",68,4,2,[]],["PPS06","Práctica Profesional Supervisada",200,4,2,[]],
["OPT2","Optativa II",68,5,1,[]],["3.4.094","Arquitectura de Aplicaciones",68,5,1,["3.4.207"]],["3.4.220","Tendencias Tecnológicas",68,5,1,[]],["3.4.100","Proyecto Final de Ingeniería en Informática",300,5,1,[]],["3.4.098","Calidad de Software",68,5,1,["3.4.214"]],
["OPT3","Optativa III",68,5,2,[]],["3.4.221","Negocios Tecnológicos",68,5,2,[]],["3.4.135","Tecnología e Innovación",68,5,2,[]],["2.3.056","Derecho Informático",68,5,2,[]]];
/* M indexa materias por código; K indexa qué materias dependen de cada una. */
const M={},K={};C.forEach(c=>{M[c[0]]=c;K[c[0]]=[]});C.forEach(c=>c[5].forEach(p=>K[p].push(c[0])));
/* Estados y notas de ejemplo que se muestran en la primera carga. */
const S={"2.1.002":"a","2.4.216":"a","3.1.024":"a","3.1.050":"f","3.2.178":"a","3.3.121":"a","3.4.043":"a","3.4.069":"a","3.4.071":"a","3.4.072":"a","3.4.074":"f","3.4.078":"f","3.4.164":"a","3.4.207":"a","3.4.208":"f","3.4.209":"a","3.4.214":"f"};
const N={"3.4.069":5,"3.4.164":8,"2.1.002":7,"3.4.043":9,"3.4.071":7,"3.3.121":7,"3.2.178":4,"3.4.072":7,"3.1.024":4,"3.4.207":9,"3.4.209":6,"2.4.216":8};

/* Catálogo de optativas: cada fila usa código|nombre|correlativas. */
const OC=`1.1.030|DIRECCIÓN DE EMPRESAS|
1.1.031|DESARROLLO GERENCIAL|1.1.030
1.1.082|PLANEAMIENTO Y CONTROL DE GESTIÓN|1.1.031
1.1.093|LIDERAZGO Y NEGOCIACIÓN|
1.1.096|SIMULACIONES DE NEGOCIOS|
1.1.151|LA GESTIÓN EN LA SALUD HUMANA|
1.1.157|HERRAMIENTAS INFORMÁTICAS PARA LA GESTIÓN HOSPITALARIA Y SANATORIAL|
1.1.158|AUDITORÍA MÉDICA|
1.1.164|SISTEMAS INTEGRADOS DE GESTIÓN EMPRESARIAL|
1.2.001|MARKETING|
1.2.080|PLATAFORMAS Y NEGOCIOS WEB|
1.4.044|GESTIÓN FINANCIERA|1.4.076
1.4.076|FUNDAMENTOS DE ECONOMÍA|
1.4.114|ECONOMÍA DE LA SALUD|
2.1.149|GESTIÓN DE POLÍTICAS PÚBLICAS|
2.1.153|GESTIÓN DE MUNICIPIOS Y DESARROLLO LOCAL|
2.1.154|FINANZAS PÚBLICAS Y ADMINISTRACIÓN PRESUPUESTARIA|
2.3.001|INTRODUCCIÓN AL DERECHO|
2.3.003|OBLIGACIONES Y CONTRATOS|2.3.001
2.3.015|DERECHO CONSTITUCIONAL|2.3.001
2.3.069|DERECHO ADMINISTRATIVO|2.3.015
2.3.087|DERECHO DEL TRABAJO Y DE LA SEGURIDAD SOCIAL|
2.3.118|ASPECTOS MÉDICOS LEGALES Y BIOÉTICA|
2.3.174|CIBERDELITOS I|
2.5.011|TEORÍA DE LA ADMINISTRACIÓN PÚBLICA|
2.5.022|POLÍTICAS DE PREVENCIÓN DEL NARCOTRÁFICO Y LAS ADICCIONES|
2.6.055|TALLER MULTIMEDIA|
2.6.076|LIDERAZGO Y NEGOCIACIÓN|
2.8.038|RECURSOS TÉCNICOS DE LA INDUSTRIA DEL ENTRETENIMIENTO|
2.8.042|CONVERGENCIA Y PARADIGMAS TECNOLÓGICOS|
2.8.109|MANAGEMENT DE DEPORTES ELECTRÓNICOS Y GAMING|
2.8.165|PRÁCTICA Y ENTRENAMIENTO DE ALTA COMPETENCIA EN ESPORTS: MOBA|
2.8.167|PRÁCTICA Y ENTRENAMIENTO DE ALTA COMPETENCIA EN ESPORTS: FPS|
3.1.021|INVESTIGACIÓN OPERATIVA|3.1.049
3.1.042|FUNDAMENTOS DE EPIDEMIOLOGÍA, ESTADÍSTICA Y SALUD PÚBLICA|
3.2.066|INTRODUCCIÓN A LA ACTIVIDAD AGROPECUARIA|
3.2.071|BIOLOGÍA Y FISIOLOGÍA MOLECULAR|3.2.181
3.2.082|MICROBIOLOGÍA GENERAL|3.2.181
3.2.083|GENÉTICA MOLECULAR|3.2.181
3.2.088|BIOINFORMÁTICA|
3.2.181|INTRODUCCIÓN A LA BIOLOGÍA MOLECULAR Y CELULAR|
3.3.060|SISTEMAS DIGITALES I|3.3.068
3.3.061|SISTEMAS DIGITALES II|3.3.060
3.3.064|COSTOS INDUSTRIALES|
3.3.067|ELECTROTECNIA|3.1.055
3.3.068|FUNDAMENTOS DE ELECTRÓNICA|
3.3.069|CAMPOS Y ONDAS ELECTROMAGNÉTICAS|3.1.055
3.3.075|PROGRAMACIÓN Y CONTROL DE LA PRODUCCIÓN|
3.3.101|INSTALACIONES ELECTROMECÁNICAS|3.3.067
3.3.104|MÁQUINAS HIDRÁULICAS Y CIRCUITOS TERMOHIDRÁULICOS|
3.3.111|PROCESOS INDUSTRIALES|
3.3.124|TECNOLOGÍA DE LOS MATERIALES ELECTRÓNICOS|3.1.055
3.3.125|TEORÍA DE LOS CIRCUITOS|3.3.067
3.3.126|LABORATORIO DE MEDICIONES ELECTRÓNICAS|3.3.068
3.3.127|SISTEMAS EMBEBIDOS|3.3.060
3.4.085|TELEINFORMÁTICA Y REDES II|
3.4.131|GESTIÓN DE PERSONAS EN ORGANIZACIONES DE TECNOLOGÍA|
3.4.176|INTRODUCCIÓN AL DISEÑO DE VIDEOJUEGOS|
3.4.180|DISEÑO DE INTERFACES Y UX|
3.4.226|DISEÑO Y DESARROLLO WEB|
3.4.228|TESTING DE APLICACIONES|
3.5.005|TECNOLOGÍAS PARA LA FRONTERA AGROPECUARIA|
3.5.009|SISTEMAS DE INFORMACIÓN GEOGRÁFICA|
3.5.010|INNOVACIONES TECNOLÓGICAS|
3.5.014|AGRICULTURA DE PRECISIÓN|
4.3.014|ANÁLISIS Y DESARROLLO DE AUDIENCIAS|
4.3.016|TALLER DE NARRATIVAS DIGITALES|
4.3.027|PERIODISMO DE DATOS|
4.3.040|PLATAFORMAS MEDIÁTICAS|
4.3.043|MANAGEMENT DE PLATAFORMAS DE ENTRETENIMIENTO|
4.6.061|COMUNICACIÓN EN REDES SOCIALES|
4.8.001|TECNOLOGÍA DIGITAL PARA EL DISEÑO|
4.8.070|TEORÍA Y PRÁCTICA DEL SONIDO: EDICIÓN DE SONIDO, AUDIO DIGITAL|
4.8.082|DISEÑO AUDIOVISUAL I|
4.8.087|SONIDO Y ELABORACIÓN DE BANDA SONORA|
4.8.130|DISEÑO DE EXPERIENCIA DE USUARIO|
5.4.001|EXPERIENCIA INTERNACIONAL DE APRENDIZAJE|
V1.1.146|CONSULTORÍA|
V2.3.003|OBLIGACIONES Y CONTRATOS|2.3.001
V3.1.017|PROGRAMACIÓN OPERATIVA|`.trim().split("\n").map(l=>l.split("|"));
