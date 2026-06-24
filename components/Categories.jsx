"use client";

import { motion } from "framer-motion";

const categories = [
  {
    name: "Luxury Pret",
    desc: "Statement formals for special evenings",
    img: "https://images.unsplash.com/photo-1733731402869-57e0cce24aea?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Lawn Collection",
    desc: "Breathable everyday elegance",
    img: "https://images.unsplash.com/photo-1701252072712-e939599623f2?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Embroidered 3-Piece",
    desc: "Shirt, trouser & dupatta sets",
    img: "https://images.unsplash.com/photo-1707576618343-26a1b377ca7a?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Formal & Bridal",
    desc: "Heavily worked occasion wear",
    img: "https://images.unsplash.com/photo-1747847471517-952a3eb93a89?auto=format&fit=crop&w=700&q=80",
  },
];

const card = {
  hidden: { y: 40, opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" },
  }),
};

export default function Categories() {
  return (
    <section id="categories" className="section-pad mx-auto max-w-7xl py-24">
      <div className="mb-14 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-medium uppercase tracking-[0.3em] text-rose-deep"
        >
          Curated For You
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl"
        >
          Shop by Category
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => (
          <motion.a
            key={c.name}
            href="#collection"
            custom={i}
            variants={card}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ y: -8 }}
            className="group relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-soft ring-1 ring-gold/15"
          >
            <img
              src={c.img}
              alt={c.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-5">
              <h3 className="font-serif text-xl font-semibold text-ivory">
                {c.name}
              </h3>
              <p className="mt-1 text-sm text-ivory/80">{c.desc}</p>
              <span className="mt-3 inline-block text-xs font-medium uppercase tracking-widest text-gold-light opacity-0 transition group-hover:opacity-100">
                Explore →
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
