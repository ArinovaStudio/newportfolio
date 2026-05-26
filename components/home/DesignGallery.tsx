"use client";

import Image from "next/image";
import { usePinnedReveal } from "@/animations";
import { SITE_NAME } from "@/config";
import { dmSerifDisplay, unbounded } from "@/fonts";
import { motion } from "framer-motion";
import LineRevealOnScroll from "../LineReveal";
const images = [
  "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1519643381401-22c77e60520e?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1200&auto=format&fit=crop",
];

const headerVariant: any = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const gridVariant: any = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariant: any = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};
export default function DesignGallery() {
  const { sectionRef } = usePinnedReveal();

  return (
    <main className="relative text-white">
      {/* GRID */}
      <section className="px-5 py-12 md:px-10 
    border-t
    border-white/10">
        {/* HEADER */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              variants={headerVariant}
              initial="hidden"
              whileInView="show"
              custom={0}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.4em] text-white/40"
            >
              <LineRevealOnScroll text={`Design Gallery`} />
            </motion.p>

            <motion.h2
              variants={headerVariant}
              initial="hidden"
              whileInView="show"
              custom={1}
              viewport={{ once: true }}
              className={`mt-4 text-3xl font-extrabold leading-[0.95] md:text-5xl ${unbounded.className}`}
            >
              <LineRevealOnScroll text={`Crafted Interfaces,`}/>
              <span className="block text-white/40">
                <LineRevealOnScroll text={`Built by ${SITE_NAME}`}/>
              </span>
            </motion.h2>
          </div>

          <motion.p
            variants={headerVariant}
            initial="hidden"
            whileInView="show"
            custom={2}
            viewport={{ once: true }}
            className="max-w-sm text-sm leading-relaxed text-white/40"
          >
            <LineRevealOnScroll lineLength={20} text={`A curated collection of UI experiments, brand visuals, and interactive concepts designed to push modern web aesthetics, motion, and usability.`}/>
          </motion.p>
        </div>

        {/* GRID */}
        <motion.div
          variants={gridVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="columns-1 gap-5 sm:columns-2 lg:columns-3"
        >
          {images.map((image: string, i: number) => (
            <motion.div
              key={i}
              variants={itemVariant}
              className="group relative mb-5 overflow-hidden"
              style={{
                clipPath:
                  "polygon(0 24px,24px 0,100% 0,100% calc(100% - 24px),calc(100% - 24px) 100%,0 100%)",
              }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Image
                  src={image}
                  alt="Image"
                  width={1200}
                  height={1600}
                  className="h-auto w-full object-cover"
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* PINNED SECTION */}
      <section
        ref={sectionRef}
        className="
    relative
    flex
    h-screen
    items-center
    justify-center
    overflow-hidden
    border-t
    border-white/10
  "
      >

        {/* cursor light */}
        <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen">
          <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />
        </div>

        <div className="text-center">
          {/* NEXT */}
          <div className="overflow-hidden">
            <span
              className="
          reveal-word
          inline-block
          font-unbounded
          text-xs
          uppercase
          tracking-[0.6em]
          text-white/30
        "
            >
              Next
            </span>
          </div>

          {/* YOUR DESIGN */}
          <div className="mt-6 overflow-hidden">
            <span
              className={`
          reveal-word
          inline-block
          text-5xl
          tracking-[1]
          md:text-7xl
          lg:text-7xl
          ${unbounded.className}
          `}
            >
              Your Design
            </span>
          </div>

          {/* CAN BE HERE */}
          <div className="overflow-hidden">
            <span
              className={`
          reveal-word
          inline-block
          font-extrabold
          text-5xl
          tracking-[1]
          md:text-7xl
          lg:text-6xl
          bg-gradient-to-r
          from-white
          via-white/80
          to-white/40
          bg-clip-text
          text-transparent
          ${dmSerifDisplay.className}
          italic
          `}
            >
              Can Be Here
            </span>
          </div>

          {/* CTA hint */}
          <div className="mt-10 overflow-hidden">
            <span
              className="reveal-word inline-block text-xs uppercase tracking-[0.4em] text-white/20"
            >
              Scroll to explore
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}