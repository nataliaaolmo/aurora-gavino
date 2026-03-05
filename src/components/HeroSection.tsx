import { motion } from "framer-motion";
import heroPortrait from "@/assets/hero-portrait.jpg";

const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden">
      {/* Subtle ruffle shape behind portrait */}
      <svg
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[700px] md:w-[700px] md:h-[800px] opacity-[0.08]"
        viewBox="0 0 500 600"
        fill="none"
      >
        <path
          d="M250 50 C350 30 450 100 430 200 C470 280 420 370 380 400 C400 480 350 550 250 560 C150 550 100 480 120 400 C80 370 30 280 70 200 C50 100 150 30 250 50Z"
          fill="hsl(40 45% 57%)"
        />
      </svg>

      <div className="container mx-auto px-6 max-w-6xl grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text */}
        <motion.div
          className="text-center lg:text-left order-2 lg:order-1"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-display text-5xl md:text-7xl font-light text-foreground leading-tight tracking-wide">
            Natalia Olmo
          </h1>
          <p className="font-display text-2xl md:text-3xl text-primary italic mt-2 tracking-wider">
            Sevillana con pasión por la moda flamenca
          </p>
          <motion.button
            onClick={scrollToAbout}
            className="mt-10 px-8 py-3 bg-primary text-primary-foreground font-body text-sm tracking-[0.2em] uppercase rounded-sm hover:opacity-90 transition-opacity"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Descubre mi perfil
          </motion.button>
        </motion.div>

        {/* Portrait */}
        <motion.div
          className="flex justify-center order-1 lg:order-2"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
        >
          <div className="relative">
            <img
              src={heroPortrait}
              alt="Portrait in flamenco dress"
              className="w-[320px] md:w-[400px] lg:w-[440px] h-auto object-cover rounded-sm"
            />
            {/* Gold accent line */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-px bg-gold opacity-60" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
