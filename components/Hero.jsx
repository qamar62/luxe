"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};
const item = {
  hidden: { y: 30, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-blush-50 via-ivory to-blush-100 pt-28"
    >
      {/* Decorative blobs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], rotate: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-rose/30 blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], y: [0, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-32 left-10 h-80 w-80 rounded-full bg-gold-light/30 blur-3xl"
      />

      <div className="section-pad mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ivory/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold-dark"
          >
            <Sparkles size={14} /> New Summer Collection 2026
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 font-serif text-4xl font-semibold leading-tight text-charcoal sm:text-5xl lg:text-6xl"
          >
            Elegance,
            <br />
            <span className="text-gold-gradient animate-shimmer">
              Ready to Wear
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-base leading-relaxed text-charcoal/70 sm:text-lg"
          >
            Exquisite Pakistani stitched suits crafted for the modern woman.
            Premium fabrics, timeless silhouettes, and intricate detailing —
            delivered to your doorstep.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#collection"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-dark to-gold px-7 py-3.5 text-sm font-medium text-ivory shadow-soft transition hover:scale-105"
            >
              Shop the Collection
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3.5 text-sm font-medium text-gold-dark transition hover:bg-blush-100"
            >
              Order on WhatsApp
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-12 flex items-center gap-8"
          >
            {[
              { n: "5K+", l: "Happy Clients" },
              { n: "120+", l: "Designs" },
              { n: "4.9★", l: "Avg. Rating" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-serif text-2xl font-semibold text-gold-dark">
                  {s.n}
                </p>
                <p className="text-xs uppercase tracking-wide text-charcoal/60">
                  {s.l}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-gold/20"
          >
            <img
              src="https://images.unsplash.com/photo-1733470324488-d0e10d014d80?auto=format&fit=crop&w=900&q=80"
              alt="Luxe By Rahmah stitched suit"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute -bottom-5 -left-5 rounded-2xl bg-ivory/95 px-5 py-4 shadow-soft ring-1 ring-gold/20 backdrop-blur"
          >
            <p className="font-serif text-sm font-semibold text-charcoal">
              Hand-finished
            </p>
            <p className="text-xs text-charcoal/60">Premium lawn & chiffon</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
