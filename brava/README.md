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
- 104 recetas de una porción con ingredientes, cantidades y preparación, agrupadas en familias de platos.
- 100 alimentos organizados por categoría, con selección para despensa y exclusiones.

El cuestionario inicial usa doce preguntas. El perfil permite ajustar objetivo, experiencia, energía, equipo, disponibilidad y preferencias de comida. Las sesiones se pueden retomar después de cerrar la app.

- **Hoy:** check-in diario, plan, tres comidas sugeridas y resumen semanal.
- **Entrenar:** rutina, GIF por ejercicio con instrucciones por fase, registro de series, comparación de marcas y búsqueda por músculo.
- **Comida:** despensa con categorías, exclusiones, compras y recetas ordenadas por ingredientes disponibles. Cada receta tiene un modo de preparación paso a paso.
- **Progreso:** sesiones, series por músculo, comidas y mediciones de peso.
- **Perfil:** temas y reinicio manual de los datos del dispositivo.

## Fotografía

El catálogo incluye 504 imágenes generadas: 300 de técnica (tres fases por ejercicio), 104 de recetas y 100 de alimentos. El catálogo muestra cada imagen en su ficha y agrupa las nuevas en láminas WebP que se descargan al consultar las fichas. Las láminas descargadas quedan disponibles sin conexión. Cada ejercicio muestra un GIF de tres fotogramas en bucle, generado con sus fotos de técnica. Se puede pausar y respeta la preferencia de movimiento reducido al abrir la app. Los GIF consultados quedan disponibles sin conexión. Las imágenes de técnica están pendientes de revisión por un entrenador.

## Publicar en GitHub Pages

Para el despliegue desde una rama, elegí `main` y `/(root)` en Settings → Pages. Usá la misma revisión de archivos en `brava/index.html` y `brava/sw.js`.
