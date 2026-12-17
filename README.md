# Mi plan 1621

Pequeña aplicación web para seguir el avance personal en el plan 1621 de Ingeniería en Informática. Permite marcar el estado de las materias, consultar correlatividades, elegir optativas y organizar un recorrido tentativo por períodos.

## Qué incluye

- **Resumen del avance:** materias aprobadas, porcentaje de la carrera y estados agrupados por año.
- **Mapa:** materias ordenadas por año y cuatrimestre. Al pasar el cursor sobre una materia se destacan sus correlativas anteriores y posteriores.
- **Grilla:** la misma información en una presentación compacta, agrupada por año.
- **Estados de cursada:** aprobada, pendiente de final, cursando o pendiente. El borde punteado identifica materias disponibles según las correlativas registradas.
- **Títulos:** referencia visual a los hitos de Analista en Informática e Ingeniero en Informática.
- **Minors y optativas:** búsqueda de materias optativas, organizadas en grupos temáticos, y selección de hasta tres para los espacios Optativa I, II y III.
- **Anotador:** planificación de materias por año y período. Muestra el total de materias y horas anotadas.
- **Importación y exportación:** permite descargar un archivo JSON con los datos personales de la aplicación y restaurarlos después.

## Cómo abrirlo

Es un proyecto estático: no necesita instalar dependencias, compilar ni configurar un servidor de aplicación.

1. Descargá o cloná el repositorio.
2. Abrí `index.html` en un navegador moderno.

Para servirlo localmente por HTTP, también podés iniciar un servidor estático desde la carpeta del proyecto; por ejemplo, con Python:

```bash
python3 -m http.server 8000
```

Después, abrí `http://localhost:8000` en el navegador. La tipografía personalizada se carga desde Google Fonts cuando hay conexión a Internet; si no, se usan tipografías alternativas del sistema.

## Uso

1. Elegí **Estado** en una materia para cambiar su situación.
2. Usá el mapa o la grilla para explorar el plan y las correlatividades.
3. En **Minors/Optativas**, buscá por nombre o código y asigná una materia a uno de los tres espacios optativos.
4. En **Notas**, elegí un año y un período y agregá materias para armar una planificación tentativa. El anotador permite quitar materias y recorrer los períodos con datos.
5. Abrí **Configuración** para exportar los datos a un archivo o importar una copia anterior.

Los estados y la planificación representan el seguimiento personal en la aplicación; no verifican la situación académica oficial ni reemplazan el plan publicado por la institución.

## Datos y privacidad

La aplicación no usa un servidor ni una base de datos propia. Guarda los cambios en el almacenamiento local (`localStorage`) del navegador y del origen desde el que se abrió. Por eso:

- Los datos no se sincronizan entre navegadores o dispositivos.
- Borrar los datos del sitio en el navegador puede eliminarlos.
- Si se abre el mismo archivo desde ubicaciones u orígenes distintos, el navegador puede tratar cada uno como un almacenamiento separado.
- Para conservar o trasladar el progreso, usá **Exportar mis datos** y guardá el JSON en un lugar seguro. **Importar** carga el archivo exportado desde esta aplicación.

El archivo exportado puede contener estados de materias, notas, nombres de optativas seleccionadas y la planificación por período. No incluye datos enviados a un servicio remoto.

## Archivos del proyecto

- `index.html`: interfaz, estilos, datos del plan y lógica de la aplicación.
- `manifest.webmanifest`: metadatos para navegadores compatibles con experiencias instalables.
- `icon-192.png`, `icon-512.png` y `apple-touch-icon.png`: iconos de la aplicación.

La aplicación está implementada con HTML, CSS y JavaScript nativos, sin framework ni proceso de construcción. El manifiesto aporta metadatos de instalación; por sí solo no garantiza funcionamiento sin conexión.

## Estructura de los datos del plan

La lista de materias está declarada en `index.html`. Cada materia usa esta estructura:

```text
[código, nombre, horas, año, cuatrimestre, [códigos de correlativas]]
```

Los estados se guardan con estas claves internas:

| Clave |               Estado              |
| ----- | --------------------------------- |
|  `a`  | Aprobada                          |
|  `f`  | Pendiente de final                |
|  `c`  | Cursando                          |
|  `p`  | Pendiente (estado predeterminado) |

La disponibilidad se estima a partir de las correlativas que figuran en los datos del proyecto. Algunas materias especiales, como las optativas, la práctica profesional supervisada y el proyecto final, se manejan aparte de esa estimación.

## Mantenimiento

Para actualizar la oferta, los nombres, las horas o las correlatividades, editá las estructuras de datos en `index.html`. Los grupos de minors y la lista de optativas también se definen allí. Al cambiar códigos, revisá las referencias desde correlativas, grupos temáticos, estados iniciales y notas para que sigan apuntando a materias existentes.
