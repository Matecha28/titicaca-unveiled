import { createFileRoute } from "@tanstack/react-router";
import { Scrollytelling } from "@/components/titicaca/Scrollytelling";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Titicaca · 13 años de contaminación, 25 años de futuro" },
      { name: "description", content: "Reconstrucción interactiva de la calidad de agua de las 9 cuencas peruanas del Lago Titicaca a partir de datos ANA 2013-2025 y escenarios al 2050." },
      { property: "og:title", content: "Titicaca · Línea de tiempo del colapso" },
      { property: "og:description", content: "Scrollytelling sobre la contaminación del Lago Titicaca con datos reales de la Autoridad Nacional del Agua." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-[#07090f] text-white">
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[1.05] text-white md:text-7xl">
          El Titicaca <em className="italic text-white/60">que</em> heredaremos
        </h1>
        <p className="mt-6 max-w-xl font-serif text-base leading-relaxed text-white/60 md:text-lg">
          Trece años de monitoreo oficial reconstruidos en un solo lago vivo.
          Desplázate para ver cómo cambian sus nueve cuencas año tras año, y qué
          tres futuros lo esperan en 2050.
        </p>
        <div className="mt-12 animate-bounce font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          ↓ Scroll
        </div>
      </section>
      <Scrollytelling />
      <footer className="border-t border-white/5 px-6 py-16 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
        Fuente: Autoridad Nacional del Agua (ANA) · Informes Técnicos 2013–2025 · ECA: D.S. 004-2017-MINAM
      </footer>
    </main>
  );
}
