import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TiticacaMap } from "./TiticacaMap";
import { type Escenario } from "@/data/titicaca";

interface Chapter {
  year: number;
  escenario: Escenario;
  focus?: string;
  kicker: string;
  title: string;
  body: string;
  stat?: { value: string; label: string };
}

// 7 capítulos — estructura: 4 pasado/presente + 3 futuro (condensado)
const chapters: Chapter[] = [
  {
    year: 2013, escenario: "sin",
    kicker: "El punto de partida",
    title: "El lago más alto del mundo ya tenía heridas en 2013",
    body: "Cuando la ANA inicia el monitoreo sistemático de las nueve cuencas peruanas, el diagnóstico revela algo que nadie quería confirmar: Llallimayo ya arrojaba aluminio y hierro cuatro veces por encima del límite legal. El sistema Ramis acumulaba metales. El lago, a 3,812 metros sobre el nivel del mar, ya estaba bajo presión.",
  },
  {
    year: 2015, escenario: "sin", focus: "llallimayo",
    kicker: "Llallimayo · 2015",
    title: "El primer río que cambió de color",
    body: "Aguas abajo de la unidad minera Aruntani, el Llallimayo se tiñe de amarillo ácido. Es la señal más visible de lo que ocurre bajo la superficie: aluminio, cadmio y hierro viajan río abajo hacia el lago. Nadie remedia nada. En 2024, el Estado declara emergencia en cuatro distritos por contaminación hídrica.",
    stat: { value: "11×", label: "el límite de aluminio en Llallimayo · 2023" },
  },
  {
    year: 2019, escenario: "sin", focus: "azangaro",
    kicker: "Azángaro y Coata · 2019",
    title: "El sistema bajo ataque simultáneo",
    body: "Dos frentes convergen. Al norte, La Rinconada —la ciudad minera más alta del mundo— inyecta arsénico y mercurio al sistema Ramis a través de la quebrada Lunar de Oro. Al oeste, Juliaca (400,000 habitantes) vierte sus aguas residuales casi sin tratar por el río Coata. El lago recibe ambas cargas al mismo tiempo.",
    stat: { value: "60K", label: "familias de pescadores artesanales que dependen del Titicaca" },
  },
  {
    year: 2025, escenario: "sin",
    kicker: "Estado actual · 2025",
    title: "El año en que apareció el Talio",
    body: "En la quebrada Lunar de Oro se detecta por primera vez Talio en agua superficial del sistema: un metal que causa daño neurológico incluso en concentraciones mínimas, y para el que el Perú no tiene estándar específico. Es un símbolo técnico y político: las cuencas del Titicaca presentan ahora contaminantes que antes ni siquiera se medían. Cinco cuencas superan el ECA. El lago pierde su azul histórico en las zonas de influencia del Ramis.",
    stat: { value: "5 de 9", label: "cuencas con excedencias del ECA en 2025" },
  },
  {
    year: 2035, escenario: "sin",
    kicker: "Escenario sin intervención · 2035",
    title: "Las plumas de contaminación se fusionan",
    body: "Sin remediación de pasivos mineros, sin plantas de tratamiento reales en Juliaca y sin cierre efectivo de la minería informal, las cuencas críticas escalan al colapso. Para 2035, el Llallimayo, el Ramis y el Coata ya no son corrientes separadas: forman una sola mancha de metales que avanza hacia el centro del lago. La pesca artesanal en el borde norte y occidental del Titicaca colapsa.",
  },
  {
    year: 2050, escenario: "sin",
    kicker: "Escenario sin intervención · 2050",
    title: "Un sistema lacustre funcionalmente muerto",
    body: "El estado proyectado es de colapso ecológico generalizado. Los metales pesados —mercurio, arsénico, talio, cadmio— están integrados en los sedimentos del lago y aparecen en la carne de los peces. Las plantas de agua potable de Puno, que abastecen a 160,000 personas, no están diseñadas para eliminar metales pesados. Este no es el futuro inevitable. Es el futuro si no se hace nada.",
    stat: { value: "160K", label: "personas en Puno cuya agua potable viene del lago" },
  },
  {
    year: 2050, escenario: "remediacion",
    kicker: "Escenario con remediación activa · 2050",
    title: "Un Titicaca recuperable, no intacto",
    body: "El cierre real de pasivos mineros, los humedales artificiales en Llallimayo y Azángaro, y una planta de tratamiento operativa en Juliaca no devuelven el lago al estado de 1970. Pero sí lo llevan a niveles compatibles con pesca artesanal, consumo humano tratado y biodiversidad funcional. Es el único de los futuros posibles donde la palabra restauración deja de ser retórica. Las decisiones que lo hacen posible deben tomarse ahora.",
  },
];

export function Scrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [scenarioOverride, setScenarioOverride] = useState<Escenario | null>(null);
  const [yearOverride, setYearOverride] = useState<number | null>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const sections = containerRef.current?.querySelectorAll("[data-chapter]");
    sections?.forEach((sec) => {
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setActiveIndex(Number((sec as HTMLElement).dataset.chapter));
          }
        },
        { threshold: [0.5, 0.6, 0.7] }
      );
      obs.observe(sec);
      observers.push(obs);
    });

    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.scrollHeight - window.innerHeight;
      const scrolled = Math.max(0, -rect.top);
      setProgress(Math.min(1, scrolled / total));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observers.forEach((o) => o.disconnect());
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const a = chapters[activeIndex];
  const displayYear = yearOverride ?? a.year;
  const escenario: Escenario = scenarioOverride ?? a.escenario;
  const showFutureControls = (yearOverride ?? a.year) >= 2025;

  // health: 0 = lago sano (turquesa), 1 = lago enfermo (ocre)
  // Pasado: sube lentamente de 0.05 a 0.65 entre 2013 y 2025
  // Futuro sin intervención: sube más rápido hasta 1
  // Futuro con remediación: baja de 0.65 a 0.2
  const health =
    displayYear <= 2013
      ? 0.05
      : displayYear <= 2025
      ? 0.05 + ((displayYear - 2013) / 12) * 0.60
      : escenario === "sin"
      ? Math.min(1.0, 0.65 + ((displayYear - 2025) / 25) * 0.35)
      : escenario === "parcial"
      ? Math.min(0.75, 0.65 + ((displayYear - 2025) / 25) * 0.10)
      : Math.max(0.15, 0.65 - ((displayYear - 2025) / 25) * 0.50);

  const futureYears = [2030, 2035, 2040, 2045, 2050];
  const scenarios: { id: Escenario; label: string; dot: string }[] = [
    { id: "sin",        label: "Sin intervención",   dot: "#ef4444" },
    { id: "parcial",    label: "Intervención parcial",dot: "#fb923c" },
    { id: "remediacion",label: "Remediación activa",  dot: "#22d3a5" },
  ];

  return (
    <div ref={containerRef} className="relative">
      {/* Barra de progreso global */}
      <div className="fixed left-0 right-0 top-0 z-50 h-0.5 bg-white/5">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-amber-400 to-fuchsia-500 transition-[width] duration-150"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Mapa sticky */}
      <div className="sticky top-0 z-0 h-screen w-full">
        <TiticacaMap
          year={displayYear}
          escenario={escenario}
          focusId={a.focus}
          selectedId={selectedId}
          health={health}
        />

        {/* HUD: año animado */}
        <div className="pointer-events-none absolute left-4 top-4 z-20 md:left-8 md:top-8">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
            Línea de tiempo
          </div>
          <div className="flex items-baseline gap-3 overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={displayYear + "-" + escenario}
                initial={{ y: 40, opacity: 0, filter: "blur(8px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -40, opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-6xl font-bold leading-none tabular-nums text-white md:text-8xl"
                style={{ textShadow: "0 4px 30px rgba(0,0,0,0.8), 0 0 60px rgba(59,130,246,0.25)" }}
              >
                {displayYear}
              </motion.span>
            </AnimatePresence>
          </div>
          {displayYear > 2025 && (
            <motion.div
              key={escenario}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mt-2 inline-block rounded-md border border-white/15 bg-black/40 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80 backdrop-blur"
            >
              {escenario === "sin" ? "Escenario A · Sin intervención"
               : escenario === "parcial" ? "Escenario B · Intervención parcial"
               : "Escenario C · Remediación activa"}
            </motion.div>
          )}
        </div>

        {/* Leyenda */}
        <div className="pointer-events-none absolute bottom-4 left-4 z-20 flex flex-wrap gap-1.5 md:bottom-6 md:left-8">
          {[
            { c: "#22d3a5", l: "Aceptable" },
            { c: "#facc15", l: "Moderado" },
            { c: "#fb923c", l: "Alto" },
            { c: "#ef4444", l: "Crítico" },
            { c: "#a855f7", l: "Colapso" },
          ].map((x) => (
            <div key={x.l} className="flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[10px] backdrop-blur">
              <span className="h-2 w-2 rounded-full" style={{ background: x.c, boxShadow: `0 0 8px ${x.c}` }} />
              <span className="text-white/70">{x.l}</span>
            </div>
          ))}
        </div>

        {/* Panel del futuro */}
        {showFutureControls && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-4 right-4 z-30 max-w-[320px] rounded-2xl border border-white/10 bg-black/70 p-4 shadow-2xl backdrop-blur-xl md:bottom-6 md:right-8"
          >
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-white/50">
              Explorar proyecciones
            </div>
            <div className="mb-3 flex flex-col gap-1.5">
              {scenarios.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setScenarioOverride(s.id === scenarioOverride ? null : s.id)}
                  className={`flex items-center gap-2 rounded-md border px-2.5 py-2 text-left text-[12px] transition ${
                    scenarioOverride === s.id
                      ? "border-white/40 bg-white/12 text-white"
                      : "border-white/08 bg-white/[0.02] text-white/60 hover:bg-white/08"
                  }`}
                >
                  <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full" style={{ background: s.dot, boxShadow: `0 0 8px ${s.dot}` }} />
                  {s.label}
                </button>
              ))}
            </div>
            <div className="mb-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
              Año proyectado
            </div>
            <div className="flex flex-wrap gap-1">
              {futureYears.map((y) => (
                <button
                  key={y}
                  onClick={() => setYearOverride(y === yearOverride ? null : y)}
                  className={`rounded-full border px-2.5 py-1 font-mono text-[11px] transition ${
                    yearOverride === y
                      ? "border-white/50 bg-white/12 text-white"
                      : "border-white/10 bg-black/40 text-white/50 hover:text-white"
                  }`}
                >
                  {y}
                </button>
              ))}
              {(yearOverride || scenarioOverride) && (
                <button
                  onClick={() => { setYearOverride(null); setScenarioOverride(null); }}
                  className="rounded-full border border-white/15 bg-white/4 px-2 py-0.5 font-mono text-[10px] text-white/60 hover:text-white"
                >
                  reset
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Narrativa */}
      <div className="pointer-events-none relative z-10 -mt-[100vh]">
        <div className="mx-auto max-w-6xl px-4 pt-[40vh] md:px-8">
          <div className="ml-auto w-full max-w-md">
            {chapters.map((ch, i) => (
              <section
                key={i}
                data-chapter={i}
                className="pointer-events-auto mb-[60vh] transition-all duration-500 last:mb-[30vh]"
                style={{
                  opacity: i === activeIndex ? 1 : 0.2,
                  transform: i === activeIndex ? "translateY(0)" : "translateY(10px)",
                }}
              >
                <div className="rounded-2xl border border-white/8 bg-black/60 p-6 shadow-2xl backdrop-blur-xl">
                  {/* Kicker */}
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.3em] text-emerald-300/80">
                    {ch.kicker}
                  </div>
                  {/* Título */}
                  <h2 className="mb-4 font-serif text-xl font-semibold leading-snug text-white md:text-2xl">
                    {ch.title}
                  </h2>
                  {/* Cuerpo */}
                  <p className="font-serif text-[14px] leading-relaxed text-white/75">
                    {ch.body}
                  </p>
                  {/* Cifra de impacto */}
                  {ch.stat && (
                    <div className="mt-4 border-t border-white/8 pt-4">
                      <div className="font-serif text-3xl font-bold text-white">{ch.stat.value}</div>
                      <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-white/45">
                        {ch.stat.label}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
