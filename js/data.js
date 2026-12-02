// Contenido del portafolio 1MoreLife. Añade cada trabajo como un objeto en PROJECTS.
window.PROJECTS = [
  {
    id: 'charla-virtual-tecsup',
    pillar: 'games',
    year: '2026',
    tags: ['Realidad virtual', 'Modelado 3D', 'Diseño de interacciones', 'Meta Quest 3S'],
    links: {},
    aaa: {
      order: 1,
      backgroundVideos: ['video/clips/vr-01.mp4', 'video/clips/vr-02.mp4', 'video/clips/vr-03.mp4'],
      collage: [
        { src: 'img/vr/vr-basketball.jpg', es: 'Básquet interactivo', en: 'Interactive basketball' },
        { src: 'img/vr/vr-painting.jpg', es: 'Área de tiro', en: 'Shooting range' },
        { src: 'img/vr/vr-environment.jpg', es: 'Entorno virtual', en: 'Virtual environment' },
        { src: 'img/vr/vr-interaction.jpg', es: 'Herramienta de pintura en VR', en: 'VR painting tool' },
      ],
      kicker: { es: 'Realidad virtual · TECSUP', en: 'Virtual reality · TECSUP' },
    },
    es: {
      title: 'Charla Virtual TECSUP',
      status: 'Experiencia inmersiva',
      text: 'Una experiencia de realidad virtual que presenta la carrera de Diseño y Desarrollo de Simuladores y Videojuegos de TECSUP. El visitante explora un entorno 3D e interactúa con minijuegos de básquet, tiro al pato y pintura.',
      role: 'El proyecto integra modelado del escenario, programación de minijuegos e interacciones en realidad virtual. Contar con un Meta Quest 3S propio permite desarrollar, probar y presentar experiencias VR de forma independiente.',
    },
    en: {
      title: 'TECSUP Virtual Open House',
      status: 'Immersive experience',
      text: 'A virtual reality experience introducing TECSUP’s Simulation and Video Game Design and Development program. Visitors explore a 3D environment and interact with basketball, duck hunt and painting mini-games.',
      role: 'The project combines environment modeling, mini-game programming and VR interactions. Having a Meta Quest 3S makes it possible to build, test and present VR experiences independently.',
    },
  },
  {
    id: 'doomward',
    pillar: 'games',
    year: '2026',
    tags: ['Game Jam 2026 · Ganador', 'Out Of Control', 'Unity', 'PC · Acción FPS', '4 días'],
    links: { itch: 'https://nasser154.itch.io/doomward' },
    aaa: {
      order: 2,
      // A single local recording fills both halves of the moving gameplay mosaic.
      backgroundVideos: ['video/clips/doomward-01.mp4', 'video/clips/doomward-02.mp4', 'video/clips/doomward-03.mp4'],
      collage: [
        { src: 'img/doomward/doomward-combat.jpg', es: 'Combate en la torre', en: 'Combat in the tower' },
        { src: 'img/doomward/doomward-threat.jpg', es: 'Una entidad al acecho', en: 'An entity lying in wait' },
        { src: 'img/doomward/doomward-tower.jpg', es: 'Exploración de la torre', en: 'Exploring the tower' },
        { src: 'img/doomward/doomward-descent.jpg', es: 'Descenso a toda velocidad', en: 'High-speed descent' },
      ],
      kicker: { es: 'Ganador · International Game Jam 2026 · «Out Of Control»', en: 'Winner · International Game Jam 2026 · “Out Of Control”' },
    },
    es: {
      title: 'DOOMWARD',
      status: 'Ganador de Game Jam',
      text: 'Creado en cuatro días para la temática «Out Of Control», DOOMWARD es un juego de acción en primera persona donde hay que descender por una torre maldita mientras sus entidades persiguen a un protagonista que oculta un terrible secreto. La velocidad aumenta y los enemigos se acumulan: lo que al inicio parece manejable termina convirtiendo cada descenso en una lucha por recuperar el control.',
      role: 'Me encargué de la programación y el diseño del juego, trabajando en sus mecánicas y en la progresión de velocidad y peligro. El equipo creó los sprites y modelos, diseñó los niveles y desarrolló los menús y la interfaz UI/UX.',
    },
    en: {
      title: 'DOOMWARD',
      status: 'Game Jam winner',
      text: 'Created in four days around the theme “Out Of Control,” DOOMWARD is a first-person action game where players descend a cursed tower as its entities hunt a protagonist hiding a terrible secret. Speed builds and enemies gather: what begins as manageable soon turns every descent into a struggle to regain control.',
      role: 'I handled the game programming and design, working on its mechanics and the escalation of speed and danger. The team created the sprites and models, designed the levels, and built the menus and UI/UX.',
    },
  },
  {
    id: 'ww1-flight-simulator',
    pillar: 'games',
    year: '2026',
    tags: ['Unity', 'Simulación de vuelo', 'Avioneta WW1', 'Plataforma 3DOF', 'Pistones hidráulicos'],
    links: {},
    aaa: {
      order: 3,
      backgroundVideos: ['video/clips/ww1-01.mp4', 'video/clips/ww1-02.mp4', 'video/clips/ww1-03.mp4'],
      collage: [
        { src: 'img/ww1/ww1-cockpit.jpg', es: 'Puesto de pilotaje', en: 'Pilot cockpit' },
        { src: 'img/ww1/ww1-aircraft.jpg', es: 'Avioneta en vuelo', en: 'Aircraft in flight' },
        { src: 'img/ww1/ww1-clouds.jpg', es: 'Vuelo entre nubes', en: 'Flight through the clouds' },
        { src: 'img/ww1/ww1-landing.jpg', es: 'Aproximación de aterrizaje', en: 'Landing approach' },
      ],
      kicker: { es: 'Simulación inmersiva · Primera Guerra Mundial', en: 'Immersive flight simulation · World War I' },
    },
    es: {
      title: 'Simulador de vuelo WW1',
      status: 'Simulación inmersiva',
      text: 'Una experiencia de vuelo ambientada en la Primera Guerra Mundial: el piloto enciende la avioneta, surca el cielo y se prepara para aterrizar con una palanca de vuelo, pedales y controles de potencia del motor. Una plataforma de movimiento 3DOF accionada por pistones hidráulicos acompaña físicamente las maniobras, mientras los gráficos 3D recrean la cabina y el paisaje aéreo.',
      role: 'Desarrollé en Unity la mayor parte de la experiencia, desde su programación y diseño hasta los sistemas de vuelo y la integración con la plataforma hidráulica 3DOF y sus controles físicos. La interfaz UI/UX fue la única parte que estuvo a cargo de otro integrante.',
    },
    en: {
      title: 'WW1 Flight Simulator',
      status: 'Immersive simulation',
      text: 'A World War I flight experience where pilots start up a biplane, take to the sky and prepare to land using a flight stick, pedals and engine-power controls. A hydraulic piston-driven 3DOF motion platform brings the maneuvers into the physical experience, while detailed 3D visuals recreate the cockpit and aerial landscape.',
      role: 'I built most of the experience in Unity, covering programming and design, flight systems, and integration with the hydraulic 3DOF platform and physical controls. UI/UX was the only area handled by another team member.',
    },
  },
  {
    id: 'arcade-rebelion',
    pillar: 'games',
    tags: ['Unity', 'Beat ’em up 2D', 'Animación', 'Sonido y eventos', 'Segundo ciclo'],
    links: { itch: 'https://nasser154.itch.io/arcaderebellion' },
    aaa: {
      order: 4,
      backgroundVideos: ['video/clips/arcade-01.mp4', 'video/clips/arcade-02.mp4', 'video/clips/arcade-03.mp4'],
      collage: [
        { src: 'img/arcade/arcade-city.jpg', es: 'Combate en la ciudad', en: 'Street fight' },
        { src: 'img/arcade/arcade-battle.jpg', es: 'Enfrentamiento contra enemigos', en: 'Fight against enemies' },
        { src: 'img/arcade/arcade-outdoor.jpg', es: 'Escenario exterior', en: 'Outdoor stage' },
        { src: 'img/arcade/arcade-night-boss.jpg', es: 'Combate en interiores', en: 'Indoor combat' },
      ],
      kicker: { es: 'Segundo ciclo · Mi primer juego en Unity', en: 'Second term · My first Unity game' },
    },
    es: {
      title: 'ArcadeRebelion',
      status: 'Beat ’em up 2D',
      text: 'Mi primer juego desarrollado en Unity, creado durante el segundo ciclo: un beat ’em up 2D donde el jugador se enfrenta a grupos de enemigos en combates de estilo arcade. El proyecto me permitió implementar sistemas básicos de animación, sonido y eventos para dar respuesta a las acciones y ritmo a cada enfrentamiento.',
      role: 'Realicé prácticamente todo el desarrollo técnico en Unity: programación, mecánicas, animación, sonido y eventos. La parte visual y la creación de los sprites quedaron fuera de mi responsabilidad.',
    },
    en: {
      title: 'ArcadeRebelion',
      status: '2D beat ’em up',
      text: 'My first game built in Unity, created during my second term: a 2D beat ’em up where the player faces groups of enemies in arcade-style combat. It was an early opportunity to implement basic animation, sound and event systems that respond to player actions and give each encounter its rhythm.',
      role: 'I handled practically all of the technical development in Unity: programming, gameplay mechanics, animation, sound and events. The visual art and sprite creation were outside my responsibilities.',
    },
  },
  {
    id: 'pvz-regreso-brayan',
    pillar: 'games',
    tags: ['Construct 2', 'Juego fan · Plants vs. Zombies', 'Families y eventos', 'Defensa por carriles', 'Proyecto destacado en clase'],
    links: {
      url: 'https://www.construct.net/en/free-online-games/pvz-regreso-brayan-67213/play',
      label: { es: 'Jugar en Construct 2 ↗', en: 'Play on Construct 2 ↗' },
    },
    aaa: {
      order: 5,
      backgroundVideos: ['video/clips/pvz-01.mp4', 'video/clips/pvz-02.mp4', 'video/clips/pvz-03.mp4'],
      collage: [
        { src: 'img/pvz/pvz-lanes.jpg', es: 'Defensa por carriles', en: 'Lane defense' },
        { src: 'img/pvz/pvz-wave.jpg', es: 'Oleada de zombis', en: 'Zombie wave' },
        { src: 'img/pvz/pvz-defense.jpg', es: 'Plantas en acción', en: 'Plants in action' },
        { src: 'img/pvz/pvz-plants.jpg', es: 'Estrategia de defensa', en: 'Defensive strategy' },
      ],
      kicker: { es: 'Construct 2 · Proyecto destacado en clase', en: 'Construct 2 · Class standout project' },
    },
    es: {
      title: 'PVZ: Regreso de Brayan',
      status: 'Juego fan de defensa por carriles',
      text: 'Mi primer proyecto de juego con un alcance completo: una experiencia fan inspirada en Plants vs. Zombies, construida en Construct 2. El jugador organiza plantas para proteger el jardín de oleadas de zombis y administra recursos para sostener la defensa. Fue uno de los proyectos mejor valorados de mi clase y un momento clave en mi aprendizaje de lógica y arquitectura de juegos.',
      role: 'Implementé la lógica, los sistemas y los eventos en Construct 2, usando Families para compartir comportamientos y reutilizar eventos entre objetos, de forma similar al concepto de herencia. El proyecto utiliza sprites de Plants vs. Zombies DS; esos recursos visuales no son de mi autoría.',
    },
    en: {
      title: 'PVZ: Brayan’s Return',
      status: 'Fan lane-defense game',
      text: 'My first game project with a complete scope: a fan-made experience inspired by Plants vs. Zombies, built in Construct 2. Players arrange plants to protect the garden from zombie waves and manage resources to keep their defenses going. It became one of the best-rated projects in my class and a turning point in learning game logic and architecture.',
      role: 'I implemented the logic, systems and events in Construct 2, using Families to share behaviors and reuse event logic across objects, similar to inheritance. The project uses Plants vs. Zombies DS sprites; those visual assets are not my original work.',
    },
  },
];

// Estos bloques se mantienen vacíos hasta que haya información propia para mostrarlos.
window.TROPHIES = [];
window.AI_BLOCK = { flows: [] };
window.EXPERIENCE = [];
window.PRESSKIT = { href: '', size: '' };
window.CV = '';
window.CONTACT = [
  {
    label: { es: 'Correo institucional', en: 'Institutional email' },
    address: 'nasser.gonzales@tecsup.edu.pe',
    href: 'mailto:nasser.gonzales@tecsup.edu.pe',
  },
  {
    label: { es: 'Correo personal', en: 'Personal email' },
    address: 'nassergonzales154@gmail.com',
    href: 'mailto:nassergonzales154@gmail.com',
  },
];
window.SOCIALS = [];

window.UI = {
  es: {
    'aaa.nav.games': 'Proyectos', 'aaa.nav.studio': '1MoreLife',
    'aaa.sound.on': 'Sonido activado', 'aaa.sound.off': 'Sonido apagado',
    'aaa.intro.skip': 'Haz clic o pulsa una tecla para saltar',
    'aaa.hero.kicker': 'Portafolio · 1MoreLife', 'aaa.hero.role': 'DISEÑO Y DESARROLLO DE VIDEOJUEGOS',
    'aaa.hero.reel': 'Explorar proyectos', 'aaa.hero.games': 'Conoce 1MoreLife', 'aaa.hero.scroll': 'Baja',
    'aaa.chapter': 'Proyecto', 'aaa.play': 'Ver experiencia', 'aaa.watch': 'Ver video',
    'project.role': 'Mi aporte',
    'aaa.shots': 'Capturas del proyecto', 'aaa.shots.hint': 'Desliza →',
    'aaa.pf.browser': 'Navegador', 'aaa.pf.windows': 'Windows', 'aaa.pf.mobile': 'Web móvil',
    'aaa.trophies.kicker': 'Proyectos', 'aaa.trophies.title': 'Trabajo en proceso', 'aaa.trophies.more': 'Ver proyecto',
    'aaa.more.title': 'PROYECTOS', 'aaa.more.lab': 'En desarrollo', 'aaa.steam': 'Ver proyecto',
    'aaa.brands.kicker': 'Proyectos', 'aaa.brands.title': 'Proyectos', 'aaa.brands.lead': '',
    'aaa.brands.web': 'Web', 'aaa.brands.ai': 'Tecnologías', 'aaa.brands.exp': 'Experiencia',
    'aaa.brands.ai.more': 'Ver más', 'aaa.visit': 'Ver',
    'aaa.studio.kicker': 'Marca creativa en construcción', 'aaa.studio.title': '1MoreLife · 1ML',
    'aaa.studio.mission': 'Mi marca personal y punto de partida para explorar videojuegos, mundos 3D y experiencias interactivas. Un nombre provisional con una idea clara: dejar mi propia huella en cada proyecto.',
    'aaa.studio.pipeline': 'En este proyecto',
    'aaa.pipe.unity': 'Diseño de experiencias de realidad virtual.',
    'aaa.pipe.blender': 'Modelado 3D de escenarios y elementos.',
    'aaa.pipe.ai': 'Programación de minijuegos e interacciones.',
    'aaa.studio.press': 'Descargar material', 'aaa.studio.press.note': '',
    'aaa.studio.contact': 'Contacto', 'aaa.studio.follow': 'Redes',
    'aaa.footer.line': 'Cada idea puede convertirse en otra vida.',
    'aaa.footer.fine': '© 2026 1MoreLife · Portafolio personal',
    'aaa.footer.classic': 'Portafolio', 'aaa.close': 'Cerrar',
    'aaa.konami': '¡Encontraste el secreto!',
  },
  en: {
    'aaa.nav.games': 'Projects', 'aaa.nav.studio': '1MoreLife',
    'aaa.sound.on': 'Sound on', 'aaa.sound.off': 'Sound off',
    'aaa.intro.skip': 'Click or press any key to skip',
    'aaa.hero.kicker': 'Portfolio · 1MoreLife', 'aaa.hero.role': 'GAME DESIGN & DEVELOPMENT',
    'aaa.hero.reel': 'Explore projects', 'aaa.hero.games': 'Meet 1MoreLife', 'aaa.hero.scroll': 'Scroll',
    'aaa.chapter': 'Project', 'aaa.play': 'View experience', 'aaa.watch': 'Watch video',
    'project.role': 'My contribution',
    'aaa.shots': 'Project screenshots', 'aaa.shots.hint': 'Scroll →',
    'aaa.pf.browser': 'Browser', 'aaa.pf.windows': 'Windows', 'aaa.pf.mobile': 'Mobile web',
    'aaa.trophies.kicker': 'Projects', 'aaa.trophies.title': 'Work in progress', 'aaa.trophies.more': 'View project',
    'aaa.more.title': 'PROJECTS', 'aaa.more.lab': 'In development', 'aaa.steam': 'View project',
    'aaa.brands.kicker': 'Projects', 'aaa.brands.title': 'Projects', 'aaa.brands.lead': '',
    'aaa.brands.web': 'Web', 'aaa.brands.ai': 'Tools', 'aaa.brands.exp': 'Experience',
    'aaa.brands.ai.more': 'See more', 'aaa.visit': 'View',
    'aaa.studio.kicker': 'Creative brand in progress', 'aaa.studio.title': '1MoreLife · 1ML',
    'aaa.studio.mission': 'My personal brand and starting point for exploring video games, 3D worlds and interactive experiences. A provisional name with a clear idea: leave my own mark on every project.',
    'aaa.studio.pipeline': 'In this project',
    'aaa.pipe.unity': 'Virtual reality experience design.',
    'aaa.pipe.blender': '3D modeling for environments and assets.',
    'aaa.pipe.ai': 'Mini-game and interaction programming.',
    'aaa.studio.press': 'Download materials', 'aaa.studio.press.note': '',
    'aaa.studio.contact': 'Project', 'aaa.studio.follow': 'Demo',
    'aaa.footer.line': 'Every idea can become another life.',
    'aaa.footer.fine': '© 2026 1MoreLife · Personal portfolio',
    'aaa.footer.classic': 'Portfolio', 'aaa.close': 'Close',
    'aaa.konami': 'You found the secret!',
  },
};
