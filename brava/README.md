# BRAVA

Entrenamiento, nutrición y progreso en una app web instalable para iPhone. El perfil y los registros se guardan en el navegador. La app puede cargar sin conexión después de su primera visita completa.

## Probar

Serví esta carpeta por HTTP para desarrollo local.

```sh
python3 -m http.server 8080
```

Abrí http://localhost:8080. Para instalar en iPhone, abrí una publicación HTTPS en Safari, tocá Compartir y elegí Agregar a inicio.

## Catálogo

- 100 ejercicios con tres instrucciones específicas por movimiento.
- 100 recetas de una porción con ingredientes, cantidades y preparación, agrupadas en familias de platos.
- 100 alimentos organizados por categoría, con selección para despensa y exclusiones.

El cuestionario inicial usa cinco pasos. El perfil permite ajustar objetivo, experiencia, energía, equipo, disponibilidad y preferencias de comida. Las sesiones se pueden retomar después de cerrar la app.

- **Hoy:** plan recomendado y motivo de la selección.
- **Entrenar:** rutina, guía visual por fase, registro de series y biblioteca.
- **Comida:** despensa editable, exclusiones y recetas ordenadas por ingredientes disponibles. Cada receta tiene un modo de preparación paso a paso.
- **Progreso:** sesiones, series, comidas y mediciones de peso.

## Fotografía

El catálogo incluye 500 imágenes generadas: 300 de técnica (tres fases por ejercicio), 100 de recetas y 100 de alimentos. El catálogo muestra cada imagen en su ficha y agrupa las nuevas en láminas WebP que se descargan al consultar las fichas. Las láminas descargadas quedan disponibles sin conexión. Las imágenes de técnica están pendientes de revisión por un entrenador.

## Publicar en GitHub Pages

Para el despliegue desde una rama, elegí `main` y `/(root)` en Settings → Pages. La entrada de la raíz abre `brava/`. Al cambiar la revisión de los recursos, usá el mismo valor en `brava/index.html` y `brava/sw.js` para que la aplicación instalada también pueda cargar la versión exacta sin conexión.
