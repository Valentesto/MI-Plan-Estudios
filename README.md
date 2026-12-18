# Mi plan 1621

Aplicación web estática para seguir el avance personal en el plan 1621 de Ingeniería en Informática. Permite registrar el estado de las materias, consultar correlatividades, elegir optativas y organizar un recorrido tentativo por períodos.

## Funcionalidades

- **Resumen del avance:** materias aprobadas, porcentaje de la carrera y estados agrupados por año.
- **Mapa y grilla:** materias ordenadas por año y cuatrimestre. En el mapa, al pasar el cursor por una materia se destacan sus correlativas anteriores y posteriores.
- **Estados de cursada:** aprobada, pendiente de final, cursando o pendiente. El borde punteado identifica materias disponibles según las correlativas registradas.
- **Títulos:** referencia visual a los hitos de Analista en Informática e Ingeniero en Informática.
- **Minors y optativas:** búsqueda de materias optativas agrupadas por temática y selección para los espacios Optativa I, II y III.
- **Notas:** planificación de materias por año y período, con totales de materias y horas.
- **Importación y exportación:** descarga y recuperación de un archivo JSON con los datos personales de la aplicación.

## Cómo abrirlo

Es un proyecto estático: no requiere dependencias, compilación ni un servidor de aplicación.

1. Descargá o cloná el repositorio.
2. Abrí `index.html` en un navegador moderno.

También podés iniciar un servidor estático desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Luego abrí `http://localhost:8000`. La tipografía personalizada se carga desde Google Fonts cuando hay conexión a Internet; sin conexión se usan tipografías alternativas del sistema.

## Uso

1. En el mapa o la grilla, elegí el estado de una materia desde su botón.
2. Explorá las correlatividades pasando el cursor por una materia en el mapa.
3. En **Minors/Optativas**, buscá por nombre o código y asigná materias a los tres espacios optativos.
4. Abrí **Notas**, elegí un año y período y agregá materias a tu planificación tentativa.
5. Desde **Configuración**, exportá tus datos o importá una copia anterior.

El seguimiento es personal y no verifica la situación académica oficial ni reemplaza el plan publicado por la institución.

## Datos y privacidad

La aplicación no utiliza un servidor ni una base de datos propia. Guarda los cambios en el almacenamiento local (`localStorage`) del navegador y del origen desde el que se abrió. Por eso, los datos no se sincronizan entre navegadores o dispositivos y podrían perderse al borrar los datos del sitio. El navegador también puede tratar como almacenamientos separados el archivo local y una dirección HTTP.

Para conservar o trasladar el progreso, usá **Exportar mis datos** y guardá el JSON en un lugar seguro. El archivo incluye estados, notas, optativas seleccionadas y planificación por período; no envía información a un servicio remoto.

## Estructura del proyecto

```text
.
├── index.html              # Estructura de la interfaz y carga de módulos
├── manifest.webmanifest    # Metadatos para navegadores compatibles
├── css/
│   └── styles.css          # Estilos
├── js/
│   ├── data.js             # Plan, estados y notas iniciales, optativas y minors
│   ├── state.js            # Estado de materias y reglas de correlatividad
│   ├── views.js            # Resumen, mapa, grilla y catálogo de optativas
│   ├── notes.js            # Anotador y planificación por períodos
│   └── app.js              # Interacciones, importación/exportación e inicio
├── apple-touch-icon.png    # Icono para dispositivos Apple
├── icon-192.png            # Icono de aplicación de 192 × 192
└── icon-512.png            # Icono de aplicación de 512 × 512
```

La aplicación está implementada con HTML, CSS y JavaScript nativos. No usa framework ni proceso de construcción. El manifiesto aporta metadatos de instalación; por sí solo no garantiza funcionamiento sin conexión.

## Datos del plan

El catálogo principal de materias está en `js/data.js`. Cada materia usa esta estructura:

```text
[código, nombre, horas, año, cuatrimestre, [códigos de correlativas]]
```

En el mismo archivo se encuentran los estados y notas de ejemplo para la primera carga, el catálogo de optativas y los grupos temáticos de minors. Los estados iniciales solo se aplican cuando el navegador no tiene datos guardados para la aplicación.

| Clave | Estado |
| --- | --- |
| `a` | Aprobada |
| `f` | Pendiente de final |
| `c` | Cursando |
| `p` | Pendiente (predeterminado) |

La disponibilidad se estima a partir de las correlativas registradas. Optativas, práctica profesional supervisada y proyecto final tienen reglas especiales.

## Mantenimiento

Para actualizar materias, horas, años, cuatrimestres o correlatividades, editá el catálogo `C` en `js/data.js`. En ese archivo también se mantienen el catálogo `OC` y los grupos `MN` de optativas y minors. Si cambiás códigos, revisá sus referencias en correlativas, grupos, estados y planificación para que apunten a materias existentes.

La presentación y las reglas de la aplicación están separadas en `js/state.js`, `js/views.js`, `js/notes.js` y `js/app.js`. `index.html` carga estos módulos en orden de dependencia; conservá ese orden al modificar la lista de scripts.
