"use client";

import { motion } from "framer-motion";

const words = [
  "Premium Lawn",
  "Embroidered Chiffon",
  "Formal Wear",
  "Ready to Wear",
  "Free Stitching",
  "Nationwide Delivery",
  "Luxury Pret",
];

export default function Marquee() {
  const row = [...words, ...words];
  return (
    <div className="border-y border-gold/20 bg-charcoal py-4">
      <motion.div
        className="flex w-max gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {row.map((w, i) => (
          <span
            key={i}
            className="flex items-center gap-12 text-sm uppercase tracking-[0.3em] text-ivory/70"
          >
            {w}
            <span className="text-gold">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
