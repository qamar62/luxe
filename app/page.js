import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Categories from "@/components/Categories";
import Collection from "@/components/Collection";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { getContent } from "@/lib/content";

// Re-read content on every request so admin edits appear on refresh.
export const revalidate = 0;

export default async function Home() {
  const content = await getContent();

  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero image={content.hero.image} />
      <Marquee />
      <Categories items={content.categories} />
      <Collection
        items={content.products.filter((p) => p.available !== false)}
      />
      <About image={content.about.image} />
      <CTA />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
