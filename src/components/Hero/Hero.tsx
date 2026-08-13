import { ArrowRight, FileText } from "lucide-react";
import { motion } from "framer-motion";

import HeroBadges from "./HeroBadges";
import HeroStats from "./HeroStats";

import hero from "../../assets/hero/hero.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Textura de pegboard — guiño al panel de herramientas de una ferretería */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #cbd5e1 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 30% 20%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 30% 20%, black 40%, transparent 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-50/60 via-transparent to-transparent" />

      {/* Sin min-h forzado: la sección respira según su propio contenido,
          no según el alto de viewport (evita el hueco muerto bajo el header) */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 py-16 lg:grid-cols-2 lg:items-stretch lg:gap-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          

          <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-slate-900 lg:text-7xl">
            Todo para
            <span className="block text-blue-700">Construcción</span>
            Hogar e Industria
          </h1>

          <p className="mt-8 max-w-xl text-xl leading-9 text-slate-600">
            Más de 25,000 productos disponibles, atención personalizada,
            facturación CFDI y las mejores marcas del mercado.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <button className="flex items-center gap-3 rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white transition hover:bg-blue-800">
              Ver catálogo
              <ArrowRight size={20} />
            </button>

            <button className="flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-8 py-4 font-semibold text-slate-800 transition hover:border-blue-700 hover:text-blue-700">
              Solicitar cotización
              <FileText size={20} />
            </button>
          </div>

          <HeroBadges />
          <HeroStats />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative flex"
        >
          {/* Marco tipo "plano técnico" — evita que la foto se sienta pegada */}
          <div className="absolute -inset-3 rounded-2xl border border-blue-200" />
          <img
            src={hero}
            alt="Ferretería La Broca"
            className="relative h-72 w-full rounded-xl object-cover shadow-xl shadow-blue-900/10 lg:h-full"
          />
          {/* NOTA: usar aquí solo la mitad "flatlay de productos" del banner
              actual (sin logo/título/botones), recortada del PNG original.
              Eso resuelve la duplicación de mensaje y el choque navy+rojo. */}
        </motion.div>
      </div>
    </section>
  );
}