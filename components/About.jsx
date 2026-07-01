"use client";

import { motion } from "framer-motion";
import { Scissors, Truck, BadgeCheck, Gem } from "lucide-react";
import { defaultContent } from "@/lib/defaults";

const features = [
  { icon: Gem, title: "Premium Fabrics", desc: "Hand-picked lawn, chiffon, organza & silk." },
  { icon: Scissors, title: "Expert Stitching", desc: "Tailored finishing on every single piece." },
  { icon: Truck, title: "Nationwide Delivery", desc: "Fast, tracked shipping across Pakistan." },
  { icon: BadgeCheck, title: "Quality Promise", desc: "Loved by 5,000+ happy customers." },
];

export default function About({ image = defaultContent.about.image }) {
  return (
    <section id="about" className="section-pad mx-auto max-w-7xl py-24">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-gold/20">
            <img
              src={image}
              alt="The Luxe By Rahmah atelier"
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-4 top-8 rounded-2xl bg-charcoal px-5 py-4 text-ivory shadow-soft"
          >
            <p className="font-serif text-2xl font-semibold text-gold-light">
              Since 2021
            </p>
            <p className="text-xs uppercase tracking-widest text-ivory/70">
              Crafted with love
            </p>
          </motion.div>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.3em] text-rose-deep"
          >
            Our Story
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl"
          >
            Where Tradition Meets <span className="text-gold-gradient">Modern Grace</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 leading-relaxed text-charcoal/70"
          >
            Luxe By Rahmah began with a simple belief — that every woman
            deserves to feel effortlessly elegant. We design and stitch
            Pakistani suits that blend heritage craftsmanship with
            contemporary silhouettes, so you can step out beautifully without
            the wait of tailoring.
          </motion.p>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex gap-4 rounded-2xl border border-gold/15 bg-ivory/60 p-4"
              >
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blush-100 text-gold-dark">
                  <f.icon size={20} />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-charcoal">
                    {f.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-charcoal/60">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
