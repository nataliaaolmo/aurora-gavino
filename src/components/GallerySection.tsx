import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";

const images = [
  { src: gallery1, alt: "Flamenco dress ruffles detail" },
  { src: gallery2, alt: "Flamenco movement in motion" },
  { src: gallery3, alt: "Elegant silhouette portrait" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-background">
      {/* Ruffle curve divider */}
      <svg viewBox="0 0 1200 30" className="w-full h-8 mb-12 opacity-30" preserveAspectRatio="none">
        <path d="M0 15 Q100 0 200 15 Q300 30 400 15 Q500 0 600 15 Q700 30 800 15 Q900 0 1000 15 Q1100 30 1200 15" stroke="hsl(40 45% 57%)" strokeWidth="1" fill="none" />
      </svg>

      <div className="container mx-auto px-6" ref={ref}>
        <motion.h2
          className="font-display text-3xl md:text-4xl text-primary text-center tracking-[0.15em] mb-16 font-light italic"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          Mi outfit favorito del año
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="group cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <div className="relative overflow-hidden rounded-sm border border-transparent group-hover:border-gold transition-all duration-500 group-hover:shadow-lg group-hover:shadow-gold/10">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;