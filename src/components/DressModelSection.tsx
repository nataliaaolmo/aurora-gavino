import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Premio mejor gestión de redes sociales Innosoft",
    description:
      "Premio a la mejor gestión de redes sociales, potenciando visibilidad e imagen de marca en entornos creativos.",
  },
  {
    title: "EventBride (Feb 2025 – Actualmente)",
    description:
      "Colaboración en proyectos vinculados a eventos, acostumbrada a cámara, foco público y coordinación en ambientes dinámicos.",
  },
  {
    title: "LVMH Certificate 2025",
    description:
      "Formación en lujo, experiencia de cliente y atención al detalle, alineada con la alta moda flamenca.",
  },
];

const DressModelSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-background polka-subtle relative">
      <div className="container mx-auto px-6 max-w-4xl text-center" ref={ref}>
        <motion.h2
          className="font-display text-4xl md:text-5xl font-light text-foreground leading-snug mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Experiencia relevante para
          <br />
          <span className="text-primary">ser imagen de moda flamenca</span>
        </motion.h2>

        <p className="font-body text-warm-gray text-base md:text-lg font-light tracking-wide max-w-2xl mx-auto mb-10">
          Mis proyectos combinan visibilidad en redes, presencia en eventos y conocimiento del sector lujo, aportando
          una base sólida para representar una firma de trajes de flamenca.
        </p>

        <div className="gold-line w-20 mx-auto my-10" />

        <motion.ul
          className="grid md:grid-cols-3 gap-6 font-body text-warm-gray text-sm md:text-base font-light text-left"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {projects.map((p, i) => (
            <li
              key={i}
              className="bg-background/80 rounded-lg border border-border/60 p-5 flex flex-col items-start gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
              <h3 className="font-semibold text-foreground">{p.title}</h3>
              <p>{p.description}</p>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
};

export default DressModelSection;