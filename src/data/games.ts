import type { Lang } from '../i18n/ui';

export interface ControlRow {
  player: string;
  keys: string;
  action: string;
}

export interface LocalizedGameCopy {
  tagline: string;
  badge: string;
  players: string;
  description: string;
  controls: ControlRow[];
  tips: string[];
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
    },
    es: {
      tagline: 'Simulador de derrapes 3D con 26 coches personalizables y 10 circuitos.',
      badge: 'Derrape 3D',
      players: '1 Jugador',
      description:
        'Drift Hunters ofrece física de derrape 3D pura en el navegador. Encadena deslizamientos largos en diez circuitos, gana dinero con cada combo y ajusta el turbo, las marchas y la caída de las ruedas.',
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
    },
    es: {
      tagline: 'Mundo abierto 3D de superdeportivos con loopings, rampas y nitro.',
      badge: 'Acrobacias 3D',
      players: '1–Multijugador',
      description:
        'Si te gustan los loopings y saltos de PolyTrack, Madalin Stunt Cars 2 te da decenas de superdeportivos en tres mapas enormes llenos de rampas, túneles y salas multijugador.',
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
      controls: [
        { player: 'Player 1', keys: '↑ ↓ ← → · M', action: 'Drive · Nitro Boost' },
        { player: 'Player 2', keys: 'W S A D · Y', action: 'Drive · Nitro Boost' },
      ],
      tips: [
        'Save your nitro boost for straightaways right after tight chicane exits.',
        'Watch the edges on elevated sky-tracks—brake early before sharp 90-degree turns.',
      ],
    },
    es: {
      tagline: 'Pistas futuristas de neón en las alturas con pantalla dividida para 2.',
      badge: 'Pista Neón',
      players: '1–2 Jugadores',
      description:
        'Compite sobre una ciudad cyberpunk en Two Punk Racing 2. Supera pistas suspendidas en el aire, esquiva barreras y reta a un amigo en pantalla dividida local.',
      controls: [
        { player: 'Jugador 1', keys: '↑ ↓ ← → · M', action: 'Conducir · Nitro' },
        { player: 'Jugador 2', keys: 'W S A D · Y', action: 'Conducir · Nitro' },
      ],
      tips: [
        'Guarda el nitro para las rectas justo al salir de las curvas.',
        'Frena antes de los giros de 90 grados en las plataformas elevadas.',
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
      controls: [
        { player: 'Drive', keys: 'W A S D / ↑ ↓ ← →', action: 'Accelerate, brake, and steer' },
        { player: 'Nitro', keys: 'F', action: 'Activate speed boost' },
        { player: 'Handbrake', keys: 'Space', action: 'Brake / Drift' },
      ],
      tips: [
        'Line up straight with the center of each ramp before hitting the boost.',
        'Use gentle mid-air steering adjustments to land flat on narrow platforms.',
      ],
    },
    es: {
      tagline: 'Arena de acrobacias 3D low-poly con megarampas y obstáculos.',
      badge: 'Low-Poly 3D',
      players: '1 Jugador',
      description:
        'Crazy Stunts 3D combina gráficos low-poly con rampas gigantes, obstáculos móviles y plataformas de precisión.',
      controls: [
        { player: 'Conducir', keys: 'W A S D / ↑ ↓ ← →', action: 'Acelerar, frenar y girar' },
        { player: 'Nitro', keys: 'F', action: 'Activar turbo' },
        { player: 'Freno de mano', keys: 'Espacio', action: 'Frenar / Derrapar' },
      ],
      tips: [
        'Alinea el coche con el centro de la rampa antes de usar el turbo.',
        'Ajusta suavemente la dirección en el aire para aterrizar plano.',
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
      controls: [
        { player: 'Drive', keys: 'W A S D / ↑ ↓ ← →', action: 'Accelerate, brake, and steer' },
        { player: 'Handbrake', keys: 'Space', action: 'Drift around tight city corners' },
        { player: 'Nitro', keys: 'Shift', action: 'Boost speed on straights' },
      ],
      tips: [
        'Chain time-trial checkpoints to rack up easy upgrade cash early on.',
        'Tap Space lightly entering city intersections to slide cleanly without losing speed.',
      ],
    },
    es: {
      tagline: 'Carreras urbanas a toda velocidad, contrarreloj y retos de derrape.',
      badge: 'Contrarreloj',
      players: '1 Jugador',
      description:
        'Recorre una ciudad 3D abierta en Top Speed Racing 3D. Supera puntos de control contrarreloj, domina zonas de derrape y desbloquea nuevos superdeportivos.',
      controls: [
        { player: 'Conducir', keys: 'W A S D / ↑ ↓ ← →', action: 'Acelerar, frenar y girar' },
        { player: 'Freno de mano', keys: 'Espacio', action: 'Derrapar en curvas cerradas' },
        { player: 'Nitro', keys: 'Shift', action: 'Aceleración extra en rectas' },
      ],
      tips: [
        'Completa las pruebas contrarreloj al principio para conseguir mejoras rápido.',
        'Usa toques cortos de Espacio en las esquinas para no perder velocidad.',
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
      controls: [
        { player: 'Steer / Drift', keys: 'Space / Left Click', action: 'Hold to drift right, release to go straight' },
      ],
      tips: [
        'Start turning slightly before the corner edge so your rear tires stay on the platform.',
        'Spend coins on Double Score and Car Insurance boosters for deeper runs.',
      ],
    },
    es: {
      tagline: 'Adictivo derrape isométrico de un solo botón en pistas infinitas.',
      badge: 'Un Botón',
      players: '1 Jugador',
      description:
        'Drift Boss reduce las carreras arcade a puro ritmo. Mantén pulsado para girar a la derecha y suelta para ir recto sobre una pista flotante sin fin.',
      controls: [
        { player: 'Girar / Derrapar', keys: 'Espacio / Clic Izq', action: 'Mantener para girar a la derecha, soltar para ir recto' },
      ],
      tips: [
        'Empieza a girar un instante antes del borde de cada esquina.',
        'Usa monedas en el seguro de coche para salvar caídas en partidas largas.',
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
      controls: [
        { player: 'Player 1', keys: '↑ ↓ ← → · M', action: 'Drive · Nitro' },
        { player: 'Player 2', keys: 'W S A D · Y', action: 'Drive · Nitro' },
      ],
      tips: [
        'Unlock faster cars in single-player levels before challenging friends in 2P mode.',
        'Avoid clipping the side barriers—wall friction kills your lap time.',
      ],
    },
    es: {
      tagline: 'Carreras clásicas en ciudad ciberpunk para 1 o 2 jugadores.',
      badge: '2 Jugadores',
      players: '1–2 Jugadores',
      description:
        'Compite con coches deportivos futuristas en seis circuitos de neón. Supera el cronómetro en solitario o reta a un amigo en el mismo teclado.',
      controls: [
        { player: 'Jugador 1', keys: '↑ ↓ ← → · M', action: 'Conducir · Nitro' },
        { player: 'Jugador 2', keys: 'W S A D · Y', action: 'Conducir · Nitro' },
      ],
      tips: [
        'Desbloquea coches más rápidos en solitario antes de jugar a dos jugadores.',
        'Evita rozar las vallas laterales para no perder velocidad.',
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
      controls: [
        { player: 'Throttle / Brake', keys: 'W / S or ↑ / ↓', action: 'Accelerate and brake' },
        { player: 'Tilt / Flip', keys: 'A / D or ← / →', action: 'Lean back / forward in mid-air' },
        { player: 'Restart', keys: 'R', action: 'Instant level restart' },
      ],
      tips: [
        'Every clean flip subtracts 0.5 seconds from your clock—hunt for safe flip opportunities.',
        'Tap R immediately after a mistake to chase 3-star author-style times.',
      ],
    },
    es: {
      tagline: 'Contrarreloj de acrobacias con mortales, loopings y puntos de control.',
      badge: 'Contrarreloj',
      players: '1 Jugador',
      description:
        'Al igual que PolyTrack, Moto X3M trata de arañar milésimas al cronómetro. Haz mortales en el aire para restar 0,5 segundos por giro y conseguir las 3 estrellas.',
      controls: [
        { player: 'Acelerar / Frenar', keys: 'W / S o ↑ / ↓', action: 'Controlar velocidad' },
        { player: 'Inclinar / Mortal', keys: 'A / D o ← / →', action: 'Girar en el aire' },
        { player: 'Reiniciar', keys: 'R', action: 'Reinicio instantáneo' },
      ],
      tips: [
        'Cada mortal limpio resta 0,5 segundos al reloj.',
        'Pulsa R al instante tras un fallo para buscar las 3 estrellas.',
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
