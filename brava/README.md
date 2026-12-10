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

El cuestionario inicial adapta las sesiones a experiencia, objetivo, equipo, tiempo disponible y cómo se siente la persona. Nutrición ordena las recetas por disponibilidad en casa. Progreso reúne sesiones, series, comidas y mediciones de peso.

## Fotografía

El catálogo incluye 500 imágenes generadas: 300 de técnica (tres fases por ejercicio), 100 de recetas y 100 de alimentos. El catálogo muestra cada imagen en su ficha y agrupa las nuevas en láminas WebP que se descargan al consultar las fichas. Las láminas descargadas quedan disponibles sin conexión. Las imágenes de técnica están pendientes de revisión por un entrenador.
