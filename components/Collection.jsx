"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const products = [
  {
    name: "Rosewood Embroidered 3-Piece",
    price: "Rs 6,900",
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1733470381571-c3d082e68457?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Ivory Chikankari Lawn",
    price: "Rs 4,500",
    tag: "New",
    img: "https://images.unsplash.com/photo-1733470381591-c5dfb9df3c3d?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Blush Organza Formal",
    price: "Rs 9,200",
    tag: "Luxury",
    img: "https://images.unsplash.com/photo-1705920824583-0e783235394d?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Gold Zari Festive Suit",
    price: "Rs 8,400",
    tag: "Festive",
    img: "https://images.unsplash.com/photo-1597983073540-684a10b15ab1?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Peach Printed Lawn 2-Piece",
    price: "Rs 3,800",
    tag: "Summer",
    img: "https://images.unsplash.com/photo-1733209590486-4ed0bfcbc52a?auto=format&fit=crop&w=700&q=80",
  },
  {
    name: "Mauve Hand-worked Pret",
    price: "Rs 7,600",
    tag: "Limited",
    img: "https://images.unsplash.com/photo-1733209589578-97136bee7d7a?auto=format&fit=crop&w=700&q=80",
  },
];

const card = {
  hidden: { y: 50, opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.55, delay: (i % 3) * 0.1, ease: "easeOut" },
  }),
};

export default function Collection() {
  return (
    <section
      id="collection"
      className="bg-gradient-to-b from-ivory to-blush-50 py-24"
    >
      <div className="section-pad mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col items-end justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-rose-deep">
              Featured
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              The Signature Collection
            </h2>
          </div>
          <p className="max-w-sm text-sm text-charcoal/60">
            Each piece is stitched to perfection and ready to wear. Tap any
            design to order instantly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <motion.div
              key={p.name}
              custom={i}
              variants={card}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="group overflow-hidden rounded-2xl bg-ivory shadow-soft ring-1 ring-gold/10"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-gold-dark backdrop-blur">
                  {p.tag}
                </span>
                <button
                  aria-label="Add to wishlist"
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/90 text-rose-deep opacity-0 backdrop-blur transition group-hover:opacity-100 hover:text-blush-500"
                >
                  <Heart size={16} />
                </button>
                <a
                  href={whatsappLink(`Hi! I'm interested in the "${p.name}" (${p.price}). Is it available?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-x-3 bottom-3 translate-y-4 rounded-full bg-gradient-to-r from-gold-dark to-gold py-2.5 text-center text-sm font-medium text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  Order on WhatsApp
                </a>
              </div>
              <div className="flex items-center justify-between p-5">
                <div>
                  <h3 className="font-serif text-base font-semibold text-charcoal">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-charcoal/55">Stitched · Ready to wear</p>
                </div>
                <p className="font-serif text-lg font-semibold text-gold-dark">
                  {p.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
