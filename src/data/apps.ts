export interface ShowcaseApp {
  id: 'theremin' | 'airdrum' | 'aerostrings' | 'handvoice';
  name: string;
  tagline: string;
  description: string;
  category: string;
  url: string;
  accentHex: string;
  badgeClass: string;
  buttonClass: string;
  highlights: string[];
  controlsHint: string;
}

export const SHOWCASE_APPS: ShowcaseApp[] = [
  {
    id: 'theremin',
    name: 'AeroTheremin AR',
    tagline: 'Síntesis Continua Etherwave 1920',
    description:
      'Modula frecuencia y volumen en el aire con dos antenas holográficas virtuales. Incluye escalas continuas, cromáticas y pentatónicas con timbre de tubos vintage.',
    category: 'Instrumento Espacial',
    url: './apps/theremin/index.html',
    accentHex: '#00f2ff',
    badgeClass: 'bg-[#00f2ff]/15 text-[#00f2ff] border-[#00f2ff]/40',
    buttonClass: 'bg-[#00f2ff] text-[#050508] hover:bg-cyan-300 shadow-[0_0_25px_rgba(0,242,255,0.35)]',
    highlights: ['Antena de Tono + Bucle de Volumen', '3 Escalas (Continuo / Cromático / Pentatónico)', 'Escenarios Reactivos AR'],
    controlsHint: 'Mano derecha: Tono • Mano izquierda: Volumen • Modo ratón/táctil disponible',
  },
  {
    id: 'airdrum',
    name: 'AirDrum AR',
    tagline: 'Batería Aérea de 8 Piezas',
    description:
      'Tus manos se transforman en baquetas luminosas con detección de velocidad descendente y ciclo de rebote. Golpea bombo, caja, hi-hat, toms y platillos en el aire.',
    category: 'Percusión & Ritmo',
    url: './apps/airdrum/index.html',
    accentHex: '#EF3800',
    badgeClass: 'bg-[#EF3800]/15 text-[#ff6b42] border-[#EF3800]/40',
    buttonClass: 'bg-[#EF3800] text-white hover:bg-[#ff4d1a] shadow-[0_0_25px_rgba(239,56,0,0.35)]',
    highlights: ['8 Pads (Kick, Snare, Hi-Hat, Toms, Crash, Ride)', 'Dinámica real por velocidad', 'Detector de BPM en vivo'],
    controlsHint: 'Golpe aéreo hacia abajo • Clic/Tap en pads • Teclado [C, H, S, K, T, Y, R, O]',
  },
  {
    id: 'aerostrings',
    name: 'AeroStrings AR',
    tagline: 'Guitarra, Bajo, Violín y Arpa Láser',
    description:
      'Rasguea cuerdas virtuales en el aire o dibuja tus propias cuerdas en cualquier ángulo. Cambia al instante entre Guitarra Acústica, Bajo Profundo, Violín Frotado y Rock.',
    category: 'Cuerdas Holográficas',
    url: './apps/aerostrings/index.html',
    accentHex: '#f59e0b',
    badgeClass: 'bg-[#f59e0b]/15 text-[#fbbf24] border-[#f59e0b]/40',
    buttonClass: 'bg-[#f59e0b] text-[#050508] hover:bg-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.35)]',
    highlights: ['Guitarra, Bajo, Violín, Arpa, Rock y Fuzz', 'Modo Dibujar Cuerdas con pinza', 'Física de onda armónica'],
    controlsHint: 'Cruza las cuerdas con tu dedo índice • Pinza para dibujar nuevas cuerdas',
  },
  {
    id: 'handvoice',
    name: 'HandVoice AAC',
    tagline: 'Comunicador Asistivo Sin Habla',
    description:
      'Diseñado para personas que solo pueden mover sus manos y no pueden hablar. Tarjetas de alto contraste activadas por permanencia en el aire (air-dwell) con voz natural.',
    category: 'Accesibilidad & Impacto Social',
    url: './apps/handvoice/index.html',
    accentHex: '#22c55e',
    badgeClass: 'bg-[#22c55e]/15 text-[#4ade80] border-[#22c55e]/40',
    buttonClass: 'bg-[#22c55e] text-[#050508] hover:bg-emerald-400 shadow-[0_0_25px_rgba(34,197,94,0.35)]',
    highlights: ['Selección sin contacto (Air-Dwell 650ms)', 'Preguntas rápidas para cuidadores', '4 Modelos de Voz TTS en español'],
    controlsHint: 'Mantén tu dedo sobre una tarjeta 0.6s para hablar • También funciona con toque',
  },
];
