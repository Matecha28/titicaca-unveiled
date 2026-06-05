import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cuencas, getCuencaState, estadoColor, estadoLabel, type Escenario, type Estado } from "@/data/titicaca";
import { Tooltip } from "./Tooltip";

interface Props {
  year: number;
  escenario: Escenario;
  focusId?: string | null;
  selectedId?: string | null;
  health?: number;
}

function mixHex(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [ar, ag, ab] = p(a);
  const [br, bg, bb] = p(b);
  const k = Math.max(0, Math.min(1, t));
  const mix = (x: number, y: number) =>
    Math.round(x + (y - x) * k).toString(16).padStart(2, "0");
  return `#${mix(ar, br)}${mix(ag, bg)}${mix(ab, bb)}`;
}

const estadoRank: Record<Estado, number> = {
  ok: 0, moderado: 1, alto: 2, critico: 3, colapso: 4,
};
const estadoPorRank: Estado[] = ["ok", "moderado", "alto", "critico", "colapso"];

export function TiticacaMap({ year, escenario, focusId, selectedId, health = 0.3 }: Props) {
  const [hover, setHover] = useState<{ id: string; x: number; y: number } | null>(null);

  const states = useMemo(
    () => Object.fromEntries(cuencas.map((c) => [c.id, getCuencaState(c.id, year, escenario)])),
    [year, escenario]
  );

  const lakeEstado = useMemo(() => {
    const values = Object.values(states);
    const avg = values.reduce((sum, s) => sum + estadoRank[s.estado], 0) / values.length;
    return estadoPorRank[Math.max(0, Math.min(4, Math.round(avg)))];
  }, [states]);

  const focus = selectedId ? cuencas.find((c) => c.id === selectedId) : null;
  const viewBox = focus
    ? `${focus.x - 260} ${focus.y - 190} 520 380`
    : "0 0 1000 700";

  const severity = estadoRank[lakeEstado] / 4;
  const tintColor = mixHex("#5eead4", estadoColor[lakeEstado], Math.max(severity, health * 0.55));
  const lakeMask = "radial-gradient(ellipse 30% 34% at 56% 42%, #000 60%, transparent 82%)";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#07090f]">
      {/* Fondo: gradiente que simula el altiplano y el lago */}
      <div
        className="absolute inset-0 transition-[filter] duration-[1200ms] ease-out"
        style={{
          background: `
            radial-gradient(ellipse 28% 32% at 56% 42%, #0d2a45 0%, #091828 55%, transparent 80%),
            radial-gradient(ellipse 70% 60% at 50% 45%, #0a1520 0%, #07090f 100%)
          `,
          filter: `hue-rotate(${health * -40}deg) contrast(1.05)`,
        }}
      />
      {/* Tinte del lago según contaminación */}
      <div
        className="absolute inset-0 transition-[background,opacity] duration-[1200ms] ease-out"
        style={{
          background: `radial-gradient(ellipse 30% 34% at 56% 42%, ${tintColor} 0%, ${tintColor} 62%, transparent 84%)`,
          opacity: 0.72,
          mixBlendMode: "color",
        }}
      />
      <div
        className="absolute inset-0 transition-[background-color,opacity] duration-[1200ms] ease-out"
        style={{
          backgroundColor: tintColor,
          opacity: 0.12 + severity * 0.16,
          mixBlendMode: "multiply",
          WebkitMaskImage: lakeMask,
          maskImage: lakeMask,
        }}
      />
      {severity < 0.5 && (
        <div
          className="absolute inset-0 transition-opacity duration-[1200ms]"
          style={{
            background:
              "radial-gradient(ellipse 22% 24% at 56% 42%, rgba(125,232,222,0.35), transparent 70%)",
            mixBlendMode: "screen",
            opacity: (0.5 - severity) * 1.4,
          }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07090f]/55 via-transparent to-[#07090f]/85 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#07090f_100%)] opacity-70 pointer-events-none" />

      <motion.svg
        viewBox={viewBox}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="absolute inset-0 h-full w-full"
        style={{ transition: "all 1.2s cubic-bezier(0.4,0,0.2,1)" }}
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {cuencas.map((c) => {
            const s = states[c.id];
            const color = estadoColor[s.estado];
            return (
              <radialGradient key={c.id} id={`grad-${c.id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={color} stopOpacity="0.85" />
                <stop offset="60%" stopColor={color} stopOpacity="0.25" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </radialGradient>
            );
          })}
        </defs>

        {cuencas.map((c) => {
          const s = states[c.id];
          const color = estadoColor[s.estado];
          const intensity = Math.min(1, s.ecaVeces / 12);
          const isCritical = s.estado === "critico" || s.estado === "colapso";
          const dim = selectedId && selectedId !== c.id;
          const highlight = selectedId === c.id || focusId === c.id;
          return (
            <g
              key={c.id}
              onMouseEnter={(e) => {
                const rect = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                setHover({ id: c.id, x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseMove={(e) => {
                const rect = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect();
                setHover({ id: c.id, x: e.clientX - rect.left, y: e.clientY - rect.top });
              }}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: "pointer", opacity: dim ? 0.08 : 1, transition: "opacity 0.6s ease" }}
            >
              {isCritical && highlight && (
                <circle cx={c.x} cy={c.y} r={c.r} fill="none" stroke={color} strokeWidth="1" opacity="0.5">
                  <animate attributeName="r" from={c.r * 0.7} to={c.r * 1.35} dur="3.2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.5" to="0" dur="3.2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={c.x} cy={c.y} r={c.r} fill={`url(#grad-${c.id})`} />
              <circle
                cx={c.x} cy={c.y}
                r={c.r * (0.4 + intensity * 0.3)}
                fill={color}
                opacity={0.25 + intensity * 0.4}
                filter="url(#glow)"
              />
              <line
                x1={c.x} y1={c.y} x2={c.inflow.x} y2={c.inflow.y}
                stroke={color}
                strokeWidth={1 + intensity * 2}
                opacity={0.4 + intensity * 0.5}
                strokeDasharray="3 4"
              />
              <ellipse
                cx={c.inflow.x} cy={c.inflow.y}
                rx={40 + intensity * 60} ry={25 + intensity * 35}
                fill={color}
                opacity={0.12 + intensity * 0.3}
                style={{ mixBlendMode: "screen" }}
              />
              {(() => {
                const labelY = c.y - c.r - 14;
                const sub = `${s.ecaVeces}× ECA · ${estadoLabel[s.estado]}`;
                const w = Math.max(c.nombre.length, sub.length) * 6.6 + 18;
                return (
                  <>
                    <rect x={c.x - w / 2} y={labelY - 14} width={w} height={38} rx={6}
                      fill="rgba(3,5,10,0.93)" stroke="rgba(255,255,255,0.16)" strokeWidth={1} />
                    <text x={c.x} y={labelY} textAnchor="middle" fill="#f3f6fb"
                      fontSize="14" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700">
                      {c.nombre}
                    </text>
                    <text x={c.x} y={labelY + 14} textAnchor="middle" fill={color}
                      fontSize="12" fontFamily="Menlo, Consolas, monospace" fontWeight="700">
                      {sub}
                    </text>
                  </>
                );
              })()}
            </g>
          );
        })}
      </motion.svg>

      {hover && <Tooltip cuencaId={hover.id} state={states[hover.id]} x={hover.x} y={hover.y} />}
    </div>
  );
}
