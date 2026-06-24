"use client";

import { Instagram, Facebook, Mail, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-blush-50">
      <div className="section-pad mx-auto grid max-w-7xl grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-semibold text-charcoal">
            Luxe <span className="text-gold-gradient">By Rahmah</span>
          </p>
          <p className="mt-3 max-w-xs text-sm text-charcoal/60">
            Premium ready-to-wear Pakistani stitched suits for the modern woman.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Instagram, href: "#" },
              { icon: Facebook, href: "#" },
              { icon: MessageCircle, href: whatsappLink() },
              { icon: Mail, href: `mailto:${site.email}` },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full bg-ivory text-gold-dark shadow-soft transition hover:scale-110 hover:bg-gold hover:text-ivory"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-charcoal">
            Shop
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/60">
            <li><a href="#categories" className="hover:text-gold-dark">Categories</a></li>
            <li><a href="#collection" className="hover:text-gold-dark">New Arrivals</a></li>
            <li><a href="#collection" className="hover:text-gold-dark">Luxury Pret</a></li>
            <li><a href="#collection" className="hover:text-gold-dark">Lawn Collection</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-charcoal">
            Company
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/60">
            <li><a href="#about" className="hover:text-gold-dark">Our Story</a></li>
            <li><a href="#contact" className="hover:text-gold-dark">Contact</a></li>
            <li><a href="#" className="hover:text-gold-dark">Size Guide</a></li>
            <li><a href="#" className="hover:text-gold-dark">Shipping & Returns</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-charcoal">
            Get in Touch
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-charcoal/60">
            <li>
              <a href={whatsappLink()} className="hover:text-gold-dark">
                {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold-dark">
                {site.email}
              </a>
            </li>
            <li>Pakistan</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/15 py-5">
        <p className="section-pad mx-auto max-w-7xl text-center text-xs text-charcoal/50">
          © {new Date().getFullYear()} Luxe By Rahmah. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
