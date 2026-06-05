// Datos curados a partir del archivo ANA 2013-2025 + proyecciones 2025-2050.
// Estados: ok | moderado | alto | critico | colapso
// Fuentes: Informes técnicos ANA-AAA XIV Titicaca. ECA: D.S. 004-2017-MINAM.

export type Estado = "ok" | "moderado" | "alto" | "critico" | "colapso";

export interface CuencaYearData {
  estado: Estado;
  ecaVeces: number; // cuántas veces supera el ECA (máx representativo del peor metal)
  metal: string;
  fuente: string;
  parametros: string;
  impacto?: string; // impacto humano directo
}

export interface Cuenca {
  id: string;
  nombre: string;
  x: number;
  y: number;
  r: number;
  inflow: { x: number; y: number };
  descripcion: string;
}

export const cuencas: Cuenca[] = [
  { id: "suches",     nombre: "Suches",     x: 760, y: 90,  r: 60, inflow: { x: 640, y: 185 }, descripcion: "Frontera con Bolivia. Minería aurífera artesanal en Ananea." },
  { id: "huancane",   nombre: "Huancané",   x: 510, y: 60,  r: 60, inflow: { x: 470, y: 170 }, descripcion: "Vertimientos de Putina y actividad minera (Cumbres del Sur SAC)." },
  { id: "ramis",      nombre: "Ramis",      x: 270, y: 110, r: 70, inflow: { x: 320, y: 205 }, descripcion: "La cuenca más grande del sistema. Recoge Azángaro, Llallimayo y Pucará." },
  { id: "azangaro",   nombre: "Azángaro",   x: 70,  y: 230, r: 60, inflow: { x: 215, y: 270 }, descripcion: "La Rinconada y Lunar de Oro: primer registro de Talio en agua superficial peruana (2025)." },
  { id: "pucara",     nombre: "Pucará",     x: 145, y: 175, r: 55, inflow: { x: 255, y: 240 }, descripcion: "Subcuenca norte del Ramis. Arrastre de metales desde Llallimayo." },
  { id: "llallimayo", nombre: "Llallimayo", x: 50,  y: 370, r: 65, inflow: { x: 195, y: 360 }, descripcion: "Cierre de mina Aruntani SAC: drenaje ácido permanente. Río teñido de amarillo." },
  { id: "coata",      nombre: "Coata",      x: 100, y: 470, r: 70, inflow: { x: 235, y: 440 }, descripcion: "Juliaca (400,000 hab.) sin planta de tratamiento operativa. Río Torococha colapsado." },
  { id: "ilpa",       nombre: "Ilpa",       x: 230, y: 600, r: 60, inflow: { x: 325, y: 535 }, descripcion: "Laguna Umayo: nitrógeno, fósforo y primer registro de mercurio (2025)." },
  { id: "ilave",      nombre: "Ilave",      x: 520, y: 660, r: 75, inflow: { x: 520, y: 560 }, descripcion: "Actividad agropecuaria, camal municipal y crecimiento urbano sin tratar." },
];

// ── SNAPSHOTS REALES (datos ANA 2013-2025) ──────────────────────────────────
// ecaVeces = valor máximo representativo del peor parámetro en ese año.
// Para metales sin límite en ECA-4, se aplica precautoriamente el ECA-3.
const Y: Record<string, Record<number, CuencaYearData>> = {

  suches: {
    2013: { estado: "moderado", ecaVeces: 1.5, metal: "Fe, Mn",  fuente: "Minería artesanal", parametros: "Fe; Mn; turbidez" },
    2019: { estado: "alto",     ecaVeces: 3,   metal: "Fe, Pb",  fuente: "Minería aurífera Ananea", parametros: "Pb; Fe; Mn" },
    2025: { estado: "alto",     ecaVeces: 8,   metal: "Fe, Al",  fuente: "Minería Ananea + geogénica", parametros: "Fe (40.2 mg/L > ECA 5); Al (40.3 mg/L > ECA 5); Mn",
      impacto: "Afecta comunidades ganaderas altoandinas y bofedales de frontera Perú-Bolivia." },
  },

  huancane: {
    2013: { estado: "moderado", ecaVeces: 1.2, metal: "Fe",     fuente: "Difusa rural", parametros: "Coliformes; Fe" },
    2023: { estado: "alto",     ecaVeces: 3.4, metal: "Cu, Pb", fuente: "Minera Cumbres del Sur SAC", parametros: "Cu; Pb; coliformes" },
    2024: { estado: "critico",  ecaVeces: 7,   metal: "Al, Pb", fuente: "Vertimientos Putina + pasivos Cumuni", parametros: "Al (34 mg/L > ECA 5); Pb; Hg; Co; Ni",
      impacto: "Los ríos Tuyto y Huancané, aguas abajo de Huatasani, son los puntos más críticos del monitoreo 2024." },
    2025: { estado: "critico",  ecaVeces: 9,   metal: "Al, Pb", fuente: "Minería Cumuni + vertimientos Putina", parametros: "Al; Pb; Hg; Fe; Mn; coliformes",
      impacto: "Comunidades de Huatasani sin acceso a agua segura por contaminación microbiológica y metálica simultánea." },
  },

  ramis: {
    2013: { estado: "alto",    ecaVeces: 3,  metal: "Fe, Mn", fuente: "Aporte histórico cuenca alta", parametros: "Fe; Mn; conductividad" },
    2019: { estado: "alto",    ecaVeces: 4,  metal: "As, Fe", fuente: "Confluencia Azángaro + Llallimayo", parametros: "As; Fe; pH ácido" },
    2025: { estado: "critico", ecaVeces: 8,  metal: "As, Pb, Tl", fuente: "Carga acumulada cuenca alta",  parametros: "As; Pb; Tl (primer registro); Fe; Mn",
      impacto: "El Ramis es la principal vía de entrada de metales al lago. Más de 60,000 familias de pescadores dependen del Titicaca en el área de influencia." },
  },

  azangaro: {
    2013: { estado: "alto",    ecaVeces: 3,  metal: "As, Fe",     fuente: "San Antonio de Putina", parametros: "As; Fe; pH" },
    2019: { estado: "critico", ecaVeces: 6,  metal: "As, Hg",     fuente: "Relaves Sillacunca / La Rinconada", parametros: "As; Hg; Mn; Pb; Zn" },
    2025: { estado: "critico", ecaVeces: 9,  metal: "Tl, As, Hg", fuente: "La Rinconada + Lunar de Oro", parametros: "Talio (primer registro en agua peruana); As; Hg; Pb; Zn",
      impacto: "La quebrada Lunar de Oro concentra los niveles más altos de arsénico y mercurio documentados en toda la cuenca. El Talio —tóxico incluso en trazas— aparece por primera vez." },
  },

  llallimayo: {
    2013: { estado: "alto",    ecaVeces: 4,  metal: "Al, Fe",     fuente: "Minería Aruntani SAC", parametros: "pH ácido; Al; Fe" },
    2019: { estado: "critico", ecaVeces: 7,  metal: "Al, Cd",     fuente: "Drenaje ácido Aruntani", parametros: "Al; Cd; Cu; Fe; Mn" },
    2023: { estado: "critico", ecaVeces: 11, metal: "Al, As, Cd", fuente: "Cierre minero Aruntani SAC", parametros: "pH; Al; As; Cd; Co; Cu; Fe; Mn; Ni; Zn",
      impacto: "Tras el cierre formal de la mina Aruntani, el drenaje ácido aumentó. El río luce amarillo permanente. Decretos de emergencia en Ayaviri, Cupi, Llalli y Umachiri (2024)." },
    2025: { estado: "colapso", ecaVeces: 14, metal: "Al, Cd, As", fuente: "Drenaje ácido permanente post-cierre", parametros: "Coloración amarilla intensa; Al 178× ECA; Cd; As; pH < 4",
      impacto: "El Llallimayo es el caso más documentado de pasivo ambiental minero en la cuenca. Sin remediación activa, el drenaje continuará décadas." },
  },

  pucara: {
    2013: { estado: "moderado", ecaVeces: 1.3, metal: "Fe",    fuente: "Difusa rural", parametros: "Coliformes; Fe" },
    2019: { estado: "alto",     ecaVeces: 2.5, metal: "Fe, Mn",fuente: "Erosión + minería incipiente", parametros: "Fe; Mn; sólidos" },
    2025: { estado: "alto",     ecaVeces: 4,   metal: "Fe, Pb",fuente: "Arrastre desde Llallimayo", parametros: "Fe; Pb; Al; sólidos suspendidos" },
  },

  coata: {
    2013: { estado: "alto",    ecaVeces: 3,  metal: "Hg",     fuente: "Vertimientos Juliaca", parametros: "DBO; coliformes; Hg" },
    2019: { estado: "critico", ecaVeces: 6,  metal: "Hg, Pb", fuente: "Torococha + PTAR colapsadas Juliaca", parametros: "E.coli; Hg; coliformes >100× ECA",
      impacto: "Juliaca (400,000 habitantes) no tiene planta de tratamiento de aguas residuales operativa. Sus desechos llegan al lago casi sin tratar." },
    2025: { estado: "critico", ecaVeces: 9,  metal: "Hg, Cd", fuente: "Vertimientos urbanos masivos Juliaca", parametros: "Hg; coliformes; nitrógeno; Cd",
      impacto: "El río Coata es la mayor fuente de contaminación microbiológica del sistema. La PTAR de Juliaca opera al 30% de capacidad." },
  },

  ilpa: {
    2013: { estado: "moderado", ecaVeces: 1.5, metal: "—",  fuente: "Difusa agrícola", parametros: "Conductividad alta" },
    2019: { estado: "alto",     ecaVeces: 2.8, metal: "—",  fuente: "Agrícola + urbana", parametros: "Conductividad; N total; P total" },
    2025: { estado: "critico",  ecaVeces: 5,   metal: "Hg", fuente: "Difusa + primer Hg en Laguna Umayo", parametros: "Conductividad (1,594 µS/cm > ECA 1,000); N; P; Hg (primer registro)",
      impacto: "La Laguna Umayo —patrimonio cultural prehispánico y refugio de aves— registra mercurio por primera vez. La conductividad crónica afecta la biodiversidad acuática." },
  },

  ilave: {
    2013: { estado: "moderado", ecaVeces: 1.4, metal: "Fe",    fuente: "Agropecuaria Zapatilla", parametros: "OD bajo; P; SST" },
    2019: { estado: "alto",     ecaVeces: 2.6, metal: "Al, Fe",fuente: "Difusa cuenca Huenque", parametros: "DBO; DQO; Al; Fe" },
    2025: { estado: "alto",     ecaVeces: 3.5, metal: "Pb, Mn",fuente: "Camal Ilave + agropecuaria + difusa", parametros: "Al; Fe; Mn; coliformes; Pb",
      impacto: "El Ilave abastece agua potable —después de tratamiento— a comunidades del altiplano sur. La carga de coliformes y metales exige plantas de tratamiento que aún no existen." },
  },
};

// ── INTERPOLACIÓN ─────────────────────────────────────────────────────────────
function lerpState(a: CuencaYearData, b: CuencaYearData, t: number): CuencaYearData {
  const estados: Estado[] = ["ok", "moderado", "alto", "critico", "colapso"];
  const ia = estados.indexOf(a.estado), ib = estados.indexOf(b.estado);
  const idx = Math.round(ia + (ib - ia) * t);
  return {
    estado: estados[Math.max(0, Math.min(estados.length - 1, idx))],
    ecaVeces: +(a.ecaVeces + (b.ecaVeces - a.ecaVeces) * t).toFixed(1),
    metal: t < 0.5 ? a.metal : b.metal,
    fuente: t < 0.5 ? a.fuente : b.fuente,
    parametros: t < 0.5 ? a.parametros : b.parametros,
    impacto: t < 0.5 ? a.impacto : b.impacto,
  };
}

export type Escenario = "sin" | "parcial" | "remediacion";

export function getCuencaState(id: string, year: number, escenario: Escenario = "sin"): CuencaYearData {
  const series = Y[id];
  const years = Object.keys(series).map(Number).sort((a, b) => a - b);

  // Pasado: interpolación entre snapshots reales
  if (year <= years[0]) return series[years[0]];
  if (year <= 2025) {
    let prev = years[0], next = years[years.length - 1];
    for (let i = 0; i < years.length - 1; i++) {
      if (year >= years[i] && year <= years[i + 1]) {
        prev = years[i]; next = years[i + 1]; break;
      }
    }
    const t = (year - prev) / Math.max(1, next - prev);
    return lerpState(series[prev], series[next], t);
  }

  // Futuro 2025 → 2050
  const base = series[2025];
  const t = (year - 2025) / 25; // 0..1
  const estados: Estado[] = ["ok", "moderado", "alto", "critico", "colapso"];
  const idx = estados.indexOf(base.estado);
  const MAX_ECA = 20; // techo realista para proyecciones (evita números absurdos)

  if (escenario === "sin") {
    // Sin intervención: todo empeora pero con techo
    const newIdx = Math.min(4, Math.round(idx + t * 1.5));
    const newEca = Math.min(MAX_ECA, +(base.ecaVeces * (1 + t * 1.2)).toFixed(1));
    return { ...base, estado: estados[newIdx], ecaVeces: newEca };
  }

  if (escenario === "parcial") {
    // Parcial: se frena el deterioro, NO mejora para cuencas ya en colapso/crítico
    const newIdx = idx >= 3
      ? idx                                          // crítico/colapso: se estabiliza
      : Math.max(1, Math.round(idx - t * 0.8));     // las demás mejoran algo
    const newEca = idx >= 3
      ? +(base.ecaVeces * (1 - t * 0.2)).toFixed(1) // baja un poco pero sigue alto
      : +(base.ecaVeces * (1 - t * 0.45)).toFixed(1);
    return { ...base, estado: estados[Math.max(0, newIdx)], ecaVeces: Math.max(0.5, newEca) };
  }

  // Remediación activa: mejora real pero gradual
  const targetIdx = idx >= 3 ? 2 : Math.max(0, idx - 2); // baja 1-2 niveles
  const newIdx = Math.round(idx + (targetIdx - idx) * t);
  const newEca = +(base.ecaVeces * Math.max(0.15, 1 - t * 0.78)).toFixed(1);
  return { ...base, estado: estados[Math.max(0, newIdx)], ecaVeces: Math.max(0.3, newEca) };
}

export const estadoColor: Record<Estado, string> = {
  ok:       "#22d3a5",
  moderado: "#facc15",
  alto:     "#fb923c",
  critico:  "#ef4444",
  colapso:  "#a855f7",
};

export const estadoLabel: Record<Estado, string> = {
  ok:       "Aceptable",
  moderado: "Moderado",
  alto:     "Alto",
  critico:  "Crítico",
  colapso:  "Colapso ecológico",
};
