"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export default function CTA() {
  return (
    <section id="contact" className="section-pad mx-auto max-w-7xl pb-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-charcoal px-8 py-16 text-center shadow-soft sm:px-16"
      >
        <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-rose/20 blur-3xl" />

        <p className="relative text-xs font-medium uppercase tracking-[0.3em] text-gold-light">
          Ready to shop?
        </p>
        <h2 className="relative mx-auto mt-4 max-w-2xl font-serif text-3xl font-semibold text-ivory sm:text-4xl">
          Find your next favourite suit today
        </h2>
        <p className="relative mx-auto mt-4 max-w-lg text-ivory/70">
          Message us on WhatsApp for instant ordering, custom sizing and the
          latest arrivals. We reply within minutes.
        </p>

        <div className="relative mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-dark to-gold px-7 py-3.5 text-sm font-medium text-ivory transition hover:scale-105"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-medium text-ivory transition hover:bg-ivory/10"
          >
            <Mail size={18} /> {site.email}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
