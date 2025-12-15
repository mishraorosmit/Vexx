"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex flex-col justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full border border-accent/50 text-xs font-semibold tracking-widest mb-6 bg-white/50 backdrop-blur-sm">
              • NEW COLLECTION LIVE
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-8">
              DEFINE <br />
              <span className="text-muted-foreground/80">YOUR SPACE.</span>
            </h1>
            <p className="max-w-xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
              Premium minimalist prints for the modern aesthetic. Curated specifically for Gen-Z visuals.
              Elevate your environment with VEXX.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="w-full sm:w-auto group">
                  Shop Prints <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/custom">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Custom Order
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* HERO IMAGES (Decorative) */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute right-0 top-1/4 w-[400px] h-[500px] bg-gray-200 hidden lg:block rounded-l-2xl overflow-hidden shadow-2xl"
        >
          {/* Placeholder for image, using a gray block or could use Next Image if I had assets */}
          <div className="w-full h-full bg-neutral-200" />
        </motion.div>
      </section>

      {/* FEATURED COLLECTIONS */}
      <section className="py-24 px-6 border-t border-accent/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
              COLLECTIONS
            </h2>
            <Link href="/shop">
              <Button variant="ghost">View All</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Collection 1 */}
            <Link href="/shop?category=monochrome" className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 mb-4">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-black tracking-tight">MONOCHROME</h3>
                  <p className="text-sm text-black/70">The power of black & white</p>
                </div>
              </div>
            </Link>

            {/* Collection 2 */}
            <Link href="/shop?category=nature" className="group">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 mb-4">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-2xl font-bold text-black tracking-tight">SNS AESTHETIC</h3>
                  <p className="text-sm text-black/70">Viral-worthy visuals</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* BEST SELLERS TEASER */}
      <section className="py-24 px-6 bg-secondary/5">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold tracking-tighter mb-12">TRENDING NOW</h2>
          {/* We will load real products here later, for now static placeholder */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-white mb-4 shadow-sm group-hover:shadow-md transition-shadow relative overflow-hidden">
                  <div className="w-full h-full bg-gray-200 animate-pulse" /> {/* Placeholder */}
                </div>
                <h3 className="font-bold text-lg">Untitled Print #{i}</h3>
                <p className="text-muted-foreground">$12.99</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/shop">
              <Button variant="primary" size="lg">Shop Best Sellers</Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
