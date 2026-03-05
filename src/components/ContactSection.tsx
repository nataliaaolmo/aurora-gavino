import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import rebujito from "@/assets/rebujito.png";
import abanico from "@/assets/abanico.png";

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-ivory relative lantern-glow overflow-hidden">
      <div className="container mx-auto px-6 max-w-2xl text-center relative z-10" ref={ref}>
        <motion.h2
          className="font-display text-3xl md:text-4xl text-primary font-light italic mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          Estoy lista para representar a la moda flamenca con elegancia y profesionalidad.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.a
            href="mailto:natalia.olmo03@gmail.com"
            className="inline-block mt-8 px-10 py-3.5 bg-primary text-primary-foreground font-body text-sm tracking-[0.2em] uppercase rounded-sm hover:opacity-90 transition-opacity"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            contacta conmigo
          </motion.a>
        </motion.div>

        <motion.div
          className="mt-10 space-y-2 font-body text-sm md:text-base text-warm-gray"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          <p>
            <span className="font-semibold text-foreground">LinkedIn:</span>{" "}
            <a
              href="https://www.linkedin.com/in/natalia-olmo-659264250/"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-primary"
            >
              linkedin.com/in/natalia-olmo-659264250
            </a>
          </p>
        </motion.div>

        <div className="mt-16 gold-line w-20 mx-auto" />
        <p className="mt-6 font-body text-warm-gray text-xs tracking-[0.15em] uppercase">
          © 2026 · Natalia Olmo Portfolio
        </p>
      </div>

      <img
        src={abanico}
        alt="Abanico"
        className="pointer-events-none select-none opacity-20 absolute -bottom-12 left-0 w-[160px] md:w-[210px] lg:w-[250px] -rotate-6"
      />
      <img
        src={rebujito}
        alt="Jarra de rebujito"
        className="pointer-events-none select-none opacity-20 absolute -bottom-10 right-4 w-[140px] md:w-[180px] lg:w-[220px]"
      />
    </section>
  );
};

export default ContactSection