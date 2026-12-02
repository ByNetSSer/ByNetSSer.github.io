# Guía para añadir proyectos a 1MoreLife

Esta guía conserva el formato visual y la información necesaria para incorporar los siguientes proyectos de forma consistente. El objetivo del portafolio es mostrar seis proyectos con evidencia real del trabajo.

## Estructura de cada sección

Cada proyecto sigue esta presentación:

1. Nombre y categoría del proyecto.
2. Mosaico de gameplay o demostración como fondo, con fragmentos aleatorios de unos 10 segundos. Los videos se silencian y solo se cargan al acercarse a su sección.
3. Collage de hasta cuatro capturas reales, cada una con una etiqueta breve.
4. Descripción clara de lo que hace el proyecto.
5. Aporte personal, herramientas y tecnologías.
6. Enlace de demo, código o publicación, si existe y se puede compartir.

La portada principal usa un solo video a pantalla completa y cambia entre fragmentos mudos de tres a cinco segundos, elegidos aleatoriamente de los gameplays actuales. Se pausa al salir de pantalla y usa videos locales en `video/`, no YouTube como fondo. El pie de página lleva el perfil de itch.io.

## Información para cada nuevo proyecto

Completa lo que tengas; podemos redactar el texto juntos.

```text
Nombre del proyecto:
Nombre corto para mostrar en la sección:
Año o periodo:
Tipo o categoría:
¿Qué hace? (1–3 frases):
¿Quién lo usaría y para qué?:
Mi aporte concreto:
¿Fue individual o en equipo? ¿Qué hizo el equipo?:
Herramientas y tecnologías:
Reto técnico o creativo que resolví:
Resultado, alcance o estado actual:
Videos originales disponibles:
Capturas disponibles:
Demo o publicación pública:
Repositorio de código público (si existe):
Qué partes no se pueden publicar:
```

## Preparar los medios

- **Videos de fondo:** MP4/H.264 sin audio, preferiblemente de hasta 720p y por debajo de unos 20 MB por archivo. Se pueden preparar versiones web a partir de videos más pesados.
- **Capturas:** de tres a cuatro imágenes claras que muestren momentos distintos, como una mecánica, el entorno, una interacción y una pantalla importante. Se pueden extraer de los videos.
- Evita capturas de Unity con herramientas, gizmos o ventanas del editor, salvo que mostrar el proceso sea el propósito de esa imagen.
- Usa nombres cortos y descriptivos, por ejemplo `video/vr-charla-0406.mp4` e `img/vr/vr-painting.jpg`.
- Cada captura debe tener una etiqueta breve que describa lo que se ve, no solo el nombre del proyecto.

## Dónde se edita

El contenido vive en [`js/data.js`](js/data.js), dentro de `window.PROJECTS`. Cada objeto de proyecto incluye versiones en español e inglés (`es` y `en`), etiquetas de tecnologías y una configuración `aaa` con:

- `backgroundVideos`: rutas a los videos locales que forman el mosaico de fondo.
- `skipFirst` (opcional): segundos iniciales que se omiten al elegir fragmentos aleatorios, útil si la grabación empieza mostrando el escritorio o una introducción.
- `collage`: imágenes y etiquetas breves para el collage visual.
- `kicker`: categoría o contexto corto, como “Realidad virtual · TECSUP”.
- `links`: enlaces públicos opcionales, como la página del proyecto en itch.io o Construct; se puede indicar una etiqueta propia para cada plataforma.

El diseño se genera desde `js/aaa.js` y los estilos están en `css/aaa.css`. Al añadir un proyecto, conserva su contribución personal y no atribuyas al autor tareas realizadas por otras personas.

## Proyectos ya incorporados

**Charla Virtual TECSUP** es el ejemplo base del portafolio: un video local ocupa todo el fondo, con cuatro capturas en collage y la descripción del proyecto. Al completar los cinco siguientes, se puede variar el tipo de medio según el proyecto sin cambiar esta estructura general.

**DOOMWARD** es el segundo ejemplo: ganador de la International Game Jam 2026 con la temática “Out Of Control”. Su ficha usa un video local optimizado para web, cuatro capturas extraídas del gameplay, separa el aporte individual del trabajo del equipo y enlaza a itch.io.

**Simulador WW1** es el tercer proyecto: una experiencia de vuelo con encendido, vuelo y aterrizaje, integrada con una plataforma de movimiento hidráulica 3DOF. La ficha destaca la programación y el diseño de experiencia a cargo del autor, con UI/UX a cargo de otro integrante.

**ArcadeRebelion** es el cuarto proyecto y el primer juego del autor en Unity, realizado durante el segundo ciclo. La ficha presenta sus sistemas básicos de combate beat ’em up, animación, sonido y eventos, y acredita por separado el trabajo visual de sprites.

**PVZ: Regreso de Brayan** es el quinto proyecto: un juego fan de Plants vs. Zombies hecho en Construct 2 y destacado en clase. La ficha presenta el uso de Families y eventos como aprendizaje de reutilización de lógica, acredita los sprites de PVZ DS y enlaza al juego en Construct.
