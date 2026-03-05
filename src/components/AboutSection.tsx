import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import farolillos from "@/assets/farolillos.png";

const CarnationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="inline-block mr-2 opacity-70">
    <path
      d="M12 4C14 2 17 3 16 6C18 4 20 6 18 8C20 9 19 12 17 11C18 14 15 15 14 12C13 15 10 15 10 12C8 15 6 14 7 11C5 12 4 9 6 8C4 6 6 4 8 6C7 3 10 2 12 4Z"
      stroke="hsl(22 55% 54%)"
      strokeWidth="1"
      fill="none"
    />
  </svg>
);

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 md:py-32 bg-ivory overflow-hidden">
      <div className="section-divider-ruffle mb-16" />

      <img
        src={farolillos}
        alt="Farolillos de feria"
        className="pointer-events-none select-none opacity-[0.08] absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="container mx-auto px-6 max-w-3xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mb-4">Sobre mí</h2>
          <div className="gold-line w-32 mx-auto mb-10" />

          <div className="space-y-5 font-body text-foreground text-base md:text-lg leading-relaxed">
            <p className="font-semibold text-foreground">
              Nací y crecí en Sevilla, rodeada desde pequeña por la magia de la Feria. El arte de las sevillanas, los
              volantes, los farolillos, el rebujito, el ambiente de las casetas y la elegancia del traje flamenca
              siempre han formado parte de mi vida. No me perdería la Feria por NADA DEL MUNDO.
            </p>
            <p className="font-semibold text-foreground">
              Soy una persona extrovertida, cercana y con gran facilidad para la comunicación. Me siento cómoda tanto en
              el trato directo como frente a la cámara, y disfruto transmitiendo autenticidad y energía positiva.
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
