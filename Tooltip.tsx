import { cuencas, estadoColor, estadoLabel, type CuencaYearData } from "@/data/titicaca";

interface Props {
  cuencaId: string;
  state: CuencaYearData;
  x: number;
  y: number;
}

export function Tooltip({ cuencaId, state, x, y }: Props) {
  const cuenca = cuencas.find((c) => c.id === cuencaId);
  if (!cuenca) return null;
  const color = estadoColor[state.estado];
  const pct = Math.min(100, (state.ecaVeces / 15) * 100);

  return (
    <div
      className="pointer-events-none absolute z-30 w-72 rounded-xl border border-white/10 p-4 backdrop-blur-xl"
      style={{
        left: Math.min(x + 16, 800),
        top: Math.min(y + 16, 600),
        background: "linear-gradient(135deg, rgba(20,28,45,0.85), rgba(7,9,15,0.85))",
        boxShadow: `0 20px 60px -10px ${color}40, 0 0 0 1px ${color}30`,
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-serif text-lg font-semibold text-white">{cuenca.nombre}</h4>
        <span
          className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
          style={{ background: `${color}25`, color }}
        >
          {estadoLabel[state.estado]}
        </span>
      </div>
      <p className="mb-3 font-serif text-xs italic leading-snug text-white/60">{cuenca.descripcion}</p>

      <div className="space-y-2 text-xs">
        <div>
          <div className="mb-1 flex justify-between text-white/50">
            <span>Excedencia ECA</span>
            <span className="font-mono" style={{ color }}>{state.ecaVeces}×</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${color}80, ${color})`, boxShadow: `0 0 12px ${color}` }}
            />
          </div>
        </div>
        <div className="flex justify-between">
          <span className="text-white/50">Metal predominante</span>
          <span className="font-mono text-white">{state.metal}</span>
        </div>
        <div>
          <div className="text-white/50">Fuente</div>
          <div className="text-white">{state.fuente}</div>
        </div>
        <div>
          <div className="text-white/50">Parámetros</div>
          <div className="font-mono text-[10px] text-white/80">{state.parametros}</div>
        </div>
      </div>
    </div>
  );
}
