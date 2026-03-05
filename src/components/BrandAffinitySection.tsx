import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import portada from "@/assets/portada.png";

const BrandAffinitySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-ivory relative overflow-hidden">
      <div className="section-divider-ruffle absolute top-0 left-0 right-0 opacity-40 pointer-events-none" />

      <img
        src={portada}
        alt="Ilustración flamenca de fondo"
        className="pointer-events-none select-none opacity-[0.08] absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="container mx-auto px-6 max-w-4xl space-y-16 relative z-10" ref={ref}>
        {/* Formación */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-4">Formación</h2>
          <div className="gold-line w-20 mx-auto mb-10" />
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-8 border border-border/60">
            <ul className="space-y-4 font-body text-sm md:text-base text-warm-gray leading-relaxed">
              <li>
                <span className="font-semibold text-foreground">
                  Máster Universitario en Lógica, Computación e Inteligencia Artificial
                </span>
                <span className="block text-xs uppercase tracking-[0.18em] mt-1">Oct 2025 – Jun 2026</span>
              </li>
              <li>
                <span className="font-semibold text-foreground">Grado en Ingeniería Informática (Software)</span>
                <span className="block text-xs uppercase tracking-[0.18em] mt-1">Sep 2021 – Jul 2025</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Idiomas */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-4">Idiomas</h2>
          <div className="gold-line w-20 mx-auto mb-10" />
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-8 border border-border/60">
            <ul className="space-y-3 font-body text-sm md:text-base text-warm-gray leading-relaxed">
              <li>
                <span className="font-semibold text-foreground">Inglés</span> — C1 Cambridge
              </li>
              <li>
                <span className="font-semibold text-foreground">Español</span> — nativo
              </li>
              <li>
                <span className="font-semibold text-foreground">Alemán</span> — nivel principiante
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Habilidades personales */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground text-center mb-4">
            Habilidades personales
          </h2>
          <div className="gold-line w-20 mx-auto mb-10" />
          <div className="bg-background/80 backdrop-blur-sm rounded-lg p-8 border border-border/60">
            <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 font-body text-sm md:text-base text-warm-gray leading-relaxed">
              <li>Extrovertida</li>
              <li>Comunicación efectiva</li>
              <li>Responsable</li>
              <li>Liderazgo</li>
              <li>Resolutiva</li>
              <li>Adaptabilidad</li>
              <li>Trabajo en equipo</li>
              <li>Organizada</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandAffinitySection;