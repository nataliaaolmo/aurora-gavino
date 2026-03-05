import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import fanIcon from "@/assets/icono-abanico.png";

const FanIcon = () => (
  <img src={fanIcon} alt="Icono de abanico" className="mb-3 h-8 w-auto opacity-80" />
);

const cards = [
  "Gestioné una cuenta de TikTok para la universidad y conseguí un gran alcance",
  "Aparecí en las noticias de Canal Sur",
  "Soy ingeniería informática y puedo solucionar problemas de forma eficiente",
  "Tengo una amplia experiencia en el uso de herramientas digitales",
  "Me encanta trabajar en equipo y enfrentarme a retos",
  "Me gustaría empezar en el mundo del marketing digital y la publicidad, y empezar con la moda flamenca puede ser un gran impulso para mi carrera"
];

const DigitalExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-sand/40">
      <div className="container mx-auto px-6 max-w-5xl" ref={ref}>
        <motion.h2
          className="font-display text-4xl md:text-5xl font-light text-foreground text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Experiencia digital
        </motion.h2>
        <div className="gold-line w-24 mx-auto mb-14" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((text, i) => (
            <motion.div
              key={i}
              className="bg-background/80 backdrop-blur-sm rounded-lg p-6 flex flex-col items-center text-center border border-border/50 hover:border-gold/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <FanIcon />
              <p className="font-body text-foreground text-sm tracking-wide font-light leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DigitalExperienceSection;