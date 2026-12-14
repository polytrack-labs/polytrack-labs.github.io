import type { Lang } from '../i18n/ui';

export interface ControlRow {
  player: string;
  keys: string;
  action: string;
}

export interface GameFaq {
  question: string;
  answer: string;
}

export interface LocalizedGameCopy {
  tagline: string;
  badge: string;
  players: string;
  description: string;
  longDescription?: string[];
  controls: ControlRow[];
  tips: string[];
  faqs?: GameFaq[];
}

export interface GameEntry {
  slug: string;
  title: string;
  embedUrl: string;
  coverImage: string;
  accent: string;
  rating: string;
  plays: string;
  en: LocalizedGameCopy;
  es: LocalizedGameCopy;
}

export const SIMILAR_GAMES: GameEntry[] = [
  {
    slug: 'drift-hunters',
    title: 'Drift Hunters',
    embedUrl: 'https://www.twoplayergames.org/embed/drift-hunters',
    coverImage:
      'https://images.twoplayergames.org/files/games/o6/drift-hunters/drift-hunters.jpg?auto=format&w=600',
    accent: '#4d78ff',
    rating: '4.9',
    plays: '3.2M',
    en: {
      tagline: '3D drift racing simulator with 26 customizable cars and 10 tracks.',
      badge: '3D Drift',
      players: '1 Player',
      description:
        'Drift Hunters delivers pure, score-chasing 3D drifting physics right in your browser. Chain long sideways slides across ten circuits—from touge mountain passes to wide dockyard arenas—earn cash from every combo, and tune your turbo, gear ratios, and camber.',
      longDescription: [
        'As a lightweight HTML5 and WebGL browser game, Drift Hunters loads directly inside the tab with zero installation, making it a natural companion if you enjoy PolyTrack’s instant restart loop and precise keyboard car control.',
        'Every drift builds a combo multiplier that banks cash as soon as you straighten out without hitting a wall. You can reinvest those earnings into 26 unlockable chassis—including classic JDM coupes and modern supercars—and fine-tune brake balance, front/rear offset, and turbo boost to match each circuit.',
      ],
      controls: [
        { player: 'Drive', keys: 'W A S D / ↑ ↓ ← →', action: 'Accelerate, brake, and steer' },
        { player: 'Handbrake', keys: 'Space', action: 'Initiate and extend a drift' },
        { player: 'Gearbox', keys: 'Left Shift / Left Ctrl', action: 'Shift up / down (manual mode)' },
        { player: 'Camera', keys: 'C', action: 'Cycle camera angles' },
      ],
      tips: [
        'Keep your drift combo multiplier alive by linking corners smoothly without spinning out.',
        'Upgrade brakes and weight reduction early—control earns more points than raw horsepower.',
        'Try the Forest or Emashi track for wide hairpins that make chaining 10x combos effortless.',
      ],
      faqs: [
        {
          question: 'Can I play Drift Hunters unblocked in my browser?',
          answer:
            'Yes. Drift Hunters runs as an HTML5/WebGL browser game with no download or account required, so it works on laptops, desktops, and Chromebooks as long as WebGL is enabled.',
        },
        {
          question: 'Which track is best for earning money fast in Drift Hunters?',
          answer:
            'Forest and Emashi offer wide, flowing corners where you can hold high-angle drifts and build 10x multipliers without clipping barriers.',
        },
      ],
    },
    es: {
      tagline: 'Simulador de derrapes 3D con 26 coches personalizables y 10 circuitos.',
      badge: 'Derrape 3D',
      players: '1 Jugador',
      description:
        'Drift Hunters ofrece física de derrape 3D pura en el navegador. Encadena deslizamientos largos en diez circuitos, gana dinero con cada combo y ajusta el turbo, las marchas y la caída de las ruedas.',
      longDescription: [
        'Al ejecutarse como un juego HTML5/WebGL ligero en el navegador, Drift Hunters no requiere descargas ni cuenta y resulta ideal si buscas el mismo control preciso con teclado que en PolyTrack.',
        'Cada derrape aumenta tu multiplicador de combo y suma créditos al enderezar el coche sin chocar. Puedes invertir ese dinero en 26 coches desbloqueables y ajustar frenos, altura y turbo para cada circuito.',
      ],
      controls: [
        { player: 'Conducir', keys: 'W A S D / ↑ ↓ ← →', action: 'Acelerar, frenar y girar' },
        { player: 'Freno de mano', keys: 'Espacio', action: 'Iniciar y alargar el derrape' },
        { player: 'Marchas', keys: 'Shift Izq / Ctrl Izq', action: 'Subir o bajar marcha' },
        { player: 'Cámara', keys: 'C', action: 'Cambiar ángulo de cámara' },
      ],
      tips: [
        'Mantén vivo el multiplicador enlazando curvas sin hacer trompos.',
        'Mejora los frenos y reduce peso al principio: el control da más puntos que la potencia bruta.',
        'Prueba el circuito Forest para encadenar curvas amplias con facilidad.',
      ],
      faqs: [
        {
          question: '¿Se puede jugar a Drift Hunters gratis sin descargar?',
          answer:
            'Sí. Funciona directamente en el navegador mediante WebGL, sin instaladores ni registro, compatible con PC, Mac y Chromebook.',
        },
        {
          question: '¿Cuál es el mejor circuito para ganar dinero rápido?',
          answer:
            'Forest y Emashi tienen curvas amplias y enlazadas que facilitan mantener multiplicadores altos sin golpear los muros.',
        },
      ],
    },
  },
  {
    slug: 'madalin-stunt-cars-2',
    title: 'Madalin Stunt Cars 2',
    embedUrl: 'https://www.twoplayergames.org/embed/madalin-stunt-cars-2',
    coverImage:
      'https://images.twoplayergames.org/files/games/other/madalin_stunt_cars_2/madalin_stunt_cars_2_180x135.jpg?auto=format&w=600',
    accent: '#ff9a2e',
    rating: '4.9',
    plays: '4.1M',
    en: {
      tagline: 'Open-world 3D supercar sandbox packed with loops, ramps, and nitro.',
      badge: '3D Stunt',
      players: '1–Multiplayer',
      description:
        'If you love PolyTrack’s loops and sky-high jumps, Madalin Stunt Cars 2 hands you keys to dozens of exotic supercars across three massive stunt maps. Blast through giant loops, launch off desert canyons, or join online free-roam rooms.',
      longDescription: [
        'Unlike strict time-trial tracks, Madalin Stunt Cars 2 gives you open-world freedom to test top speeds, experiment with nitro boosts, and link massive aerial ramps at your own pace—all inside a browser tab with no download.',
        'Every supercar is unlocked from the start, so you can swap between lightweight rally builds and hypercars immediately, customize paint colors, and practice mid-air control before heading back to PolyTrack.',
      ],
      controls: [
        { player: 'Drive', keys: 'W A S D / ↑ ↓ ← →', action: 'Drive and steer' },
        { player: 'Nitro', keys: 'Shift', action: 'Trigger nitro boost' },
        { player: 'Handbrake', keys: 'Space', action: 'Drift and tight turns' },
        { player: 'Reset / Camera', keys: 'R · C', action: 'Flip car upright · Change camera' },
      ],
      tips: [
        'Hit nitro just before entering a vertical loop to maintain grip at the apex.',
        'Use the R key anytime you land upside down to snap back onto your wheels.',
        'Test different supercars—lighter models rotate faster in mid-air for cleaner landings.',
      ],
      faqs: [
        {
          question: 'Are all cars unlocked in Madalin Stunt Cars 2?',
          answer:
            'Yes. Every supercar is available from your first session, and you can switch vehicles or enter multiplayer rooms anytime without grinding.',
        },
        {
          question: 'How do you reset your car in Madalin Stunt Cars 2?',
          answer:
            'Press R to flip your car back onto its wheels immediately after a crash or upside-down landing.',
        },
      ],
    },
    es: {
      tagline: 'Mundo abierto 3D de superdeportivos con loopings, rampas y nitro.',
      badge: 'Acrobacias 3D',
      players: '1–Multijugador',
      description:
        'Si te gustan los loopings y saltos de PolyTrack, Madalin Stunt Cars 2 te da decenas de superdeportivos en tres mapas enormes llenos de rampas, túneles y salas multijugador.',
      longDescription: [
        'A diferencia de las contrarreloj cerradas, Madalin Stunt Cars 2 ofrece libertad total en mundo abierto para probar velocidades máximas, usar nitro y encadenar saltos sin descargas.',
        'Todos los coches están desbloqueados desde el principio, así que puedes cambiar de superdeportivo al instante y entrar en salas multijugador online.',
      ],
      controls: [
        { player: 'Conducir', keys: 'W A S D / ↑ ↓ ← →', action: 'Acelerar, frenar y girar' },
        { player: 'Nitro', keys: 'Shift', action: 'Activar turbo nitro' },
        { player: 'Freno de mano', keys: 'Espacio', action: 'Derrapar en curvas cerradas' },
        { player: 'Reiniciar / Cámara', keys: 'R · C', action: 'Enderezar coche · Cambiar cámara' },
      ],
      tips: [
        'Activa el nitro justo antes de entrar en un looping vertical.',
        'Pulsa R si vuelcas para volver al instante sobre las ruedas.',
        'Los coches más ligeros giran mejor en el aire para aterrizar recto.',
      ],
      faqs: [
        {
          question: '¿Están todos los coches desbloqueados en Madalin Stunt Cars 2?',
          answer:
            'Sí, todos los superdeportivos están disponibles desde el inicio sin necesidad de desbloquearlos ni registrarse.',
        },
        {
          question: '¿Cómo se endereza el coche si vuelco?',
          answer:
            'Pulsa la tecla R en cualquier momento para volver a colocar el coche sobre sus ruedas.',
        },
      ],
    },
  },
  {
    slug: 'two-punk-racing-2',
    title: 'Two Punk Racing 2',
    embedUrl: 'https://www.twoplayergames.org/embed/two-punk-racing-2',
    coverImage:
      'https://images.twoplayergames.org/files/games/other/Two_Punk_Racing_2/two-punk-racing-2.jpg?auto=format&w=600',
    accent: '#a855f7',
    rating: '4.8',
    plays: '1.7M',
    en: {
      tagline: 'Futuristic neon sky-tracks with 2-player split-screen racing.',
      badge: 'Neon Track',
      players: '1–2 Players',
      description:
        'Race high above a neon cyberpunk skyline in Two Punk Racing 2. Tackle suspended sky-tracks, dodge laser barriers, hit boost pads, and challenge a friend in local 2-player split-screen mode.',
      longDescription: [
        'Two Punk Racing 2 sharpens the elevated track formula with tighter corners, moving hazards, and high-grip arcade handling that rewards clean racing lines just like PolyTrack.',
        'You can clear career levels solo to unlock upgraded neon supercars, or share a single keyboard with a friend in split-screen mode for instant browser multiplayer without creating an account.',
      ],
      controls: [
        { player: 'Player 1', keys: '↑ ↓ ← → · M', action: 'Drive · Nitro Boost' },
        { player: 'Player 2', keys: 'W S A D · Y', action: 'Drive · Nitro Boost' },
      ],
      tips: [
        'Save your nitro boost for straightaways right after tight chicane exits.',
        'Watch the edges on elevated sky-tracks—brake early before sharp 90-degree turns.',
      ],
      faqs: [
        {
          question: 'Can two players play Two Punk Racing 2 on the same keyboard?',
          answer:
            'Yes. Select 2-Player mode to race in local split-screen: Player 1 uses the Arrow keys + M, and Player 2 uses W A S D + Y.',
        },
        {
          question: 'Does Two Punk Racing 2 require any download?',
          answer:
            'No. It is an HTML5 browser game that loads directly in this page and supports fullscreen mode.',
        },
      ],
    },
    es: {
      tagline: 'Pistas futuristas de neón en las alturas con pantalla dividida para 2.',
      badge: 'Pista Neón',
      players: '1–2 Jugadores',
      description:
        'Compite sobre una ciudad cyberpunk en Two Punk Racing 2. Supera pistas suspendidas en el aire, esquiva barreras y reta a un amigo en pantalla dividida local.',
      longDescription: [
        'Two Punk Racing 2 perfecciona las pistas elevadas con curvas técnicas, obstáculos móviles y un manejo arcade que premia la trazada limpia, muy similar a PolyTrack.',
        'Puedes jugar en solitario para desbloquear coches más rápidos o competir a pantalla dividida en el mismo teclado sin necesidad de crear cuenta.',
      ],
      controls: [
        { player: 'Jugador 1', keys: '↑ ↓ ← → · M', action: 'Conducir · Nitro' },
        { player: 'Jugador 2', keys: 'W S A D · Y', action: 'Conducir · Nitro' },
      ],
      tips: [
        'Guarda el nitro para las rectas justo al salir de las curvas.',
        'Frena antes de los giros de 90 grados en las plataformas elevadas.',
      ],
      faqs: [
        {
          question: '¿Pueden jugar dos personas en el mismo teclado?',
          answer:
            'Sí. En el modo de 2 jugadores, el Jugador 1 usa las flechas y M, y el Jugador 2 usa W A S D y Y.',
        },
      ],
    },
  },
  {
    slug: 'crazy-stunts-3d',
    title: 'Crazy Stunts 3D',
    embedUrl: 'https://www.twoplayergames.org/embed/crazy-stunts-3d',
    coverImage:
      'https://images.twoplayergames.org/files/games/other/crazy-stunts-3d.jpg?auto=format&w=600',
    accent: '#ef4444',
    rating: '4.7',
    plays: '1.4M',
    en: {
      tagline: 'Low-poly 3D stunt arena with mega-ramps and obstacle courses.',
      badge: 'Low-Poly 3D',
      players: '1 Player',
      description:
        'Crazy Stunts 3D pairs clean low-poly visuals with towering stunt ramps, spinning hammers, and precision platforms. Pick your ride, build speed, and stick the landing across escalating stunt challenges.',
      longDescription: [
        'Fans of low-poly 3D racing games like PolyTrack will feel right at home with Crazy Stunts 3D’s crisp geometry and unforgiving gap jumps. Every level tests throttle control and mid-air alignment rather than pure top speed.',
        'Because it runs as a lightweight browser game, you can jump straight into obstacle courses on a desktop or Chromebook without installing any software.',
      ],
      controls: [
        { player: 'Drive', keys: 'W A S D / ↑ ↓ ← →', action: 'Accelerate, brake, and steer' },
        { player: 'Nitro', keys: 'F', action: 'Activate speed boost' },
        { player: 'Handbrake', keys: 'Space', action: 'Brake / Drift' },
      ],
      tips: [
        'Line up straight with the center of each ramp before hitting the boost.',
        'Use gentle mid-air steering adjustments to land flat on narrow platforms.',
      ],
      faqs: [
        {
          question: 'How do you use nitro in Crazy Stunts 3D?',
          answer:
            'Press F while accelerating to trigger your nitro boost, which helps clear long stunt gaps and steep ramps.',
        },
        {
          question: 'Is Crazy Stunts 3D free to play online?',
          answer:
            'Yes, it runs free in your browser with no download or login required.',
        },
      ],
    },
    es: {
      tagline: 'Arena de acrobacias 3D low-poly con megarampas y obstáculos.',
      badge: 'Low-Poly 3D',
      players: '1 Jugador',
      description:
        'Crazy Stunts 3D combina gráficos low-poly con rampas gigantes, obstáculos móviles y plataformas de precisión.',
      longDescription: [
        'Si disfrutas el estilo visual low-poly de PolyTrack, Crazy Stunts 3D ofrece saltos exigentes, martillos giratorios y plataformas estrechas que ponen a prueba tu precisión.',
        'Funciona directamente en el navegador sin descargas, ideal para sesiones rápidas en ordenador o Chromebook.',
      ],
      controls: [
        { player: 'Conducir', keys: 'W A S D / ↑ ↓ ← →', action: 'Acelerar, frenar y girar' },
        { player: 'Nitro', keys: 'F', action: 'Activar turbo' },
        { player: 'Freno de mano', keys: 'Espacio', action: 'Frenar / Derrapar' },
      ],
      tips: [
        'Alinea el coche con el centro de la rampa antes de usar el turbo.',
        'Ajusta suavemente la dirección en el aire para aterrizar plano.',
      ],
      faqs: [
        {
          question: '¿Cómo se activa el turbo en Crazy Stunts 3D?',
          answer:
            'Pulsa la tecla F mientras aceleras para activar el impulso de nitro antes de una rampa larga.',
        },
      ],
    },
  },
  {
    slug: 'top-speed-racing-3d',
    title: 'Top Speed Racing 3D',
    embedUrl: 'https://www.twoplayergames.org/embed/top-speed-racing-3d',
    coverImage:
      'https://images.twoplayergames.org/files/games/other/Top_Speed_Racing_3D.jpg?auto=format&w=600',
    accent: '#10b981',
    rating: '4.8',
    plays: '2.1M',
    en: {
      tagline: 'High-speed city racing, time trials, and drift challenges.',
      badge: 'Time Trial',
      players: '1 Player',
      description:
        'Tear through an open 3D city in Top Speed Racing 3D. Complete time-trial checkpoints, nail drift zones, and launch off rooftop ramps to earn cash for faster supercars and custom paint jobs.',
      longDescription: [
        'Top Speed Racing 3D blends open-city exploration with structured checkpoint time trials and drift challenges. Driving through glowing event markers starts timed sprints where clean cornering and nitro management decide your payout.',
        'It loads right in your browser as a free HTML5 racing game with no account required, making it easy to switch between PolyTrack’s custom tracks and city street racing.',
      ],
      controls: [
        { player: 'Drive', keys: 'W A S D / ↑ ↓ ← →', action: 'Accelerate, brake, and steer' },
        { player: 'Handbrake', keys: 'Space', action: 'Drift around tight city corners' },
        { player: 'Nitro', keys: 'Shift', action: 'Boost speed on straights' },
      ],
      tips: [
        'Chain time-trial checkpoints to rack up easy upgrade cash early on.',
        'Tap Space lightly entering city intersections to slide cleanly without losing speed.',
      ],
      faqs: [
        {
          question: 'How do you earn money in Top Speed Racing 3D?',
          answer:
            'Drive into city event markers to complete time trials, speed traps, and drift challenges, then spend your rewards on faster cars and upgrades.',
        },
        {
          question: 'Can I play Top Speed Racing 3D without downloading?',
          answer:
            'Yes. The full 3D game runs directly in your browser tab with keyboard controls.',
        },
      ],
    },
    es: {
      tagline: 'Carreras urbanas a toda velocidad, contrarreloj y retos de derrape.',
      badge: 'Contrarreloj',
      players: '1 Jugador',
      description:
        'Recorre una ciudad 3D abierta en Top Speed Racing 3D. Supera puntos de control contrarreloj, domina zonas de derrape y desbloquea nuevos superdeportivos.',
      longDescription: [
        'Top Speed Racing 3D combina conducción libre por la ciudad con pruebas contrarreloj y zonas de derrape que te recompensan con dinero para mejorar tu coche.',
        'Se carga gratis en el navegador sin descargas ni cuenta, siendo una gran alternativa si te gustan las contrarreloj de PolyTrack.',
      ],
      controls: [
        { player: 'Conducir', keys: 'W A S D / ↑ ↓ ← →', action: 'Acelerar, frenar y girar' },
        { player: 'Freno de mano', keys: 'Espacio', action: 'Derrapar en curvas cerradas' },
        { player: 'Nitro', keys: 'Shift', action: 'Aceleración extra en rectas' },
      ],
      tips: [
        'Completa las pruebas contrarreloj al principio para conseguir mejoras rápido.',
        'Usa toques cortos de Espacio en las esquinas para no perder velocidad.',
      ],
      faqs: [
        {
          question: '¿Cómo se consigue dinero en Top Speed Racing 3D?',
          answer:
            'Entra en los marcadores de eventos repartidos por la ciudad para completar contrarreloj, radares de velocidad y derrapes.',
        },
      ],
    },
  },
  {
    slug: 'drift-boss',
    title: 'Drift Boss',
    embedUrl: 'https://www.twoplayergames.org/embed/drift-boss',
    coverImage:
      'https://images.twoplayergames.org/files/games/other/Drift_Boss.jpg?auto=format&w=600',
    accent: '#eab308',
    rating: '4.8',
    plays: '5.6M',
    en: {
      tagline: 'Addictive one-button isometric drifting on endless elevated tracks.',
      badge: 'One-Button',
      players: '1 Player',
      description:
        'Drift Boss strips arcade racing down to pure timing. Hold to drift right, release to go straight—and stay on the narrow floating track through endless 90-degree bends, dips, and coin pickups.',
      longDescription: [
        'With only a single button—Spacebar or left mouse click—Drift Boss is one of the fastest lightweight HTML5 browser games to pick up, yet mastering narrow bridges and elevation drops takes sharp rhythm.',
        'Coins collected along the track unlock new vehicles and temporary boosters like Double Score and Car Insurance, letting you push further on endless runs.',
      ],
      controls: [
        { player: 'Steer / Drift', keys: 'Space / Left Click', action: 'Hold to drift right, release to go straight' },
      ],
      tips: [
        'Start turning slightly before the corner edge so your rear tires stay on the platform.',
        'Spend coins on Double Score and Car Insurance boosters for deeper runs.',
      ],
      faqs: [
        {
          question: 'How do you play Drift Boss?',
          answer:
            'Press and hold Spacebar (or left mouse button / touch screen) to turn right, and release to drive straight. Time each turn to stay on the floating track.',
        },
        {
          question: 'Can you play Drift Boss on a school Chromebook or mobile?',
          answer:
            'Yes. Drift Boss is a lightweight HTML5 game that runs smoothly on Chromebooks, desktops, and touchscreens without downloading anything.',
        },
      ],
    },
    es: {
      tagline: 'Adictivo derrape isométrico de un solo botón en pistas infinitas.',
      badge: 'Un Botón',
      players: '1 Jugador',
      description:
        'Drift Boss reduce las carreras arcade a puro ritmo. Mantén pulsado para girar a la derecha y suelta para ir recto sobre una pista flotante sin fin.',
      longDescription: [
        'Con un único control (Espacio o clic izquierdo), Drift Boss es uno de los juegos HTML5 más rápidos de aprender, aunque dominar las curvas estrechas y desniveles exige buenos reflejos.',
        'Las monedas que recoges desbloquean nuevos vehículos y mejoras como Doble Puntuación o Seguro de Coche para llegar más lejos.',
      ],
      controls: [
        { player: 'Girar / Derrapar', keys: 'Espacio / Clic Izq', action: 'Mantener para girar a la derecha, soltar para ir recto' },
      ],
      tips: [
        'Empieza a girar un instante antes del borde de cada esquina.',
        'Usa monedas en el seguro de coche para salvar caídas en partidas largas.',
      ],
      faqs: [
        {
          question: '¿Cómo se juega a Drift Boss?',
          answer:
            'Mantén pulsado Espacio (o haz clic) para girar a la derecha y suelta para ir recto, intentando no caer de la plataforma.',
        },
      ],
    },
  },
  {
    slug: 'two-punk-racing',
    title: 'Two Punk Racing',
    embedUrl: 'https://www.twoplayergames.org/embed/two-punk-racing',
    coverImage:
      'https://images.twoplayergames.org/files/games/other/two-punk-racing.jpg?auto=format&w=600',
    accent: '#38bdf8',
    rating: '4.7',
    plays: '1.3M',
    en: {
      tagline: 'Classic 2-player cyber-city track racing against the clock or a friend.',
      badge: '2P Racing',
      players: '1–2 Players',
      description:
        'The original Two Punk Racing puts you behind the wheel of sleek punk-styled sports cars across six neon-lit circuits. Beat the timer solo or go head-to-head on one keyboard.',
      longDescription: [
        'Built around quick arcade rounds, Two Punk Racing features responsive steering, nitro boost management, and six distinct city tracks that reward clean apexes without wall scrapes.',
        'Play solo to unlock faster cars or switch to 2-Player split-screen right in your browser with zero downloads.',
      ],
      controls: [
        { player: 'Player 1', keys: '↑ ↓ ← → · M', action: 'Drive · Nitro' },
        { player: 'Player 2', keys: 'W S A D · Y', action: 'Drive · Nitro' },
      ],
      tips: [
        'Unlock faster cars in single-player levels before challenging friends in 2P mode.',
        'Avoid clipping the side barriers—wall friction kills your lap time.',
      ],
      faqs: [
        {
          question: 'How many tracks are in Two Punk Racing?',
          answer:
            'Two Punk Racing includes six neon city circuits playable in both single-player time trials and 2-player local split-screen.',
        },
      ],
    },
    es: {
      tagline: 'Carreras clásicas en ciudad ciberpunk para 1 o 2 jugadores.',
      badge: '2 Jugadores',
      players: '1–2 Jugadores',
      description:
        'Compite con coches deportivos futuristas en seis circuitos de neón. Supera el cronómetro en solitario o reta a un amigo en el mismo teclado.',
      longDescription: [
        'Pensado para partidas rápidas en el navegador, Two Punk Racing combina manejo ágil, gestión de nitro y seis pistas urbanas donde rozar los muros penaliza tu tiempo.',
        'Juega en solitario para desbloquear coches o activa la pantalla dividida para 2 jugadores sin descargas.',
      ],
      controls: [
        { player: 'Jugador 1', keys: '↑ ↓ ← → · M', action: 'Conducir · Nitro' },
        { player: 'Jugador 2', keys: 'W S A D · Y', action: 'Conducir · Nitro' },
      ],
      tips: [
        'Desbloquea coches más rápidos en solitario antes de jugar a dos jugadores.',
        'Evita rozar las vallas laterales para no perder velocidad.',
      ],
      faqs: [
        {
          question: '¿Cuántos circuitos tiene Two Punk Racing?',
          answer:
            'Incluye seis circuitos urbanos de neón jugables tanto en solitario como en pantalla dividida para dos jugadores.',
        },
      ],
    },
  },
  {
    slug: 'moto-x3m',
    title: 'Moto X3M',
    embedUrl: 'https://www.twoplayergames.org/embed/moto-x3m',
    coverImage:
      'https://images.twoplayergames.org/files/games/other/MotoX3M.jpg?auto=format&w=600',
    accent: '#f97316',
    rating: '4.9',
    plays: '6.4M',
    en: {
      tagline: 'Fast-paced stunt time-trial racing with flips, loops, and checkpoints.',
      badge: 'Time Trial',
      players: '1 Player',
      description:
        'Just like PolyTrack, Moto X3M is all about shaving milliseconds off your run. Pull frontflips and backflips over explosive obstacles to shave 0.5 seconds per flip off your final time and earn 3-star medals.',
      longDescription: [
        'Moto X3M delivers 22 handcrafted stunt levels packed with loops, collapsing bridges, and timed hazards. Instant checkpoints and one-key restarts (R) give it the same addictive speedrun flow that PolyTrack players love.',
        'It runs smoothly as a free browser game with no download required, and stars earned from fast runs unlock new bikes for your collection.',
      ],
      controls: [
        { player: 'Throttle / Brake', keys: 'W / S or ↑ / ↓', action: 'Accelerate and brake' },
        { player: 'Tilt / Flip', keys: 'A / D or ← / →', action: 'Lean back / forward in mid-air' },
        { player: 'Restart', keys: 'R', action: 'Instant level restart' },
      ],
      tips: [
        'Every clean flip subtracts 0.5 seconds from your clock—hunt for safe flip opportunities.',
        'Tap R immediately after a mistake to chase 3-star author-style times.',
      ],
      faqs: [
        {
          question: 'How do flips help your time in Moto X3M?',
          answer:
            'Every clean frontflip or backflip reduces your final level time by 0.5 seconds, making flips essential for 3-star medals.',
        },
        {
          question: 'Can I play Moto X3M unblocked in the browser?',
          answer:
            'Yes. Moto X3M loads directly in your browser tab without Flash or any installation.',
        },
      ],
    },
    es: {
      tagline: 'Contrarreloj de acrobacias con mortales, loopings y puntos de control.',
      badge: 'Contrarreloj',
      players: '1 Jugador',
      description:
        'Al igual que PolyTrack, Moto X3M trata de arañar milésimas al cronómetro. Haz mortales en el aire para restar 0,5 segundos por giro y conseguir las 3 estrellas.',
      longDescription: [
        'Moto X3M cuenta con 22 niveles llenos de loopings, puentes que colapsan y trampas sincronizadas. Los puntos de control y el reinicio instantáneo (R) mantienen un ritmo adictivo similar al de PolyTrack.',
        'Se ejecuta gratis en el navegador sin descargas, y las estrellas obtenidas desbloquean nuevas motos.',
      ],
      controls: [
        { player: 'Acelerar / Frenar', keys: 'W / S o ↑ / ↓', action: 'Controlar velocidad' },
        { player: 'Inclinar / Mortal', keys: 'A / D o ← / →', action: 'Girar en el aire' },
        { player: 'Reiniciar', keys: 'R', action: 'Reinicio instantáneo' },
      ],
      tips: [
        'Cada mortal limpio resta 0,5 segundos al reloj.',
        'Pulsa R al instante tras un fallo para buscar las 3 estrellas.',
      ],
      faqs: [
        {
          question: '¿Para qué sirven los mortales en Moto X3M?',
          answer:
            'Cada mortal completo en el aire resta 0,5 segundos al tiempo final del nivel, clave para lograr las 3 estrellas.',
        },
      ],
    },
  },
];

export function getGameBySlug(slug: string): GameEntry | undefined {
  return SIMILAR_GAMES.find((game) => game.slug === slug);
}

export function getLocalizedGame(game: GameEntry, lang: Lang): LocalizedGameCopy {
  return lang === 'es' ? game.es : game.en;
}
