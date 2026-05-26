"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { tabs } from "@/config";

function NavbarOptions({ close }: { close: (val: boolean) => void }) {
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.15,
      },
    },
  };

  const item: any = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{
          opacity: 0,
          scale: 1.05,
          filter: "blur(12px)",
        }}

        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}

        exit={{
          opacity: 0,
          scale: 1.02,
          filter: "blur(10px)",
        }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-0 z-[2000] overflow-hidden bg-[#050505] text-white"
      >
        {/* Background Glow */}
        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-3xl" />

        {/* BIG MENU TEXT (shifted, not centered) */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ delay: 0.4 }}
          className="pointer-events-none absolute right-10 top-10 whitespace-nowrap font-unbounded text-[14vw] font-black uppercase leading-none tracking-tighter"
        >
          MENU
        </motion.h1>

        {/* TOP BAR */}
        <div className="absolute left-0 top-0 z-20 flex w-full items-center justify-between px-6 py-5 md:px-10">
          <span className="font-unbounded text-[9px] tracking-[0.35em] text-neutral-500">
            NAVIGATION
          </span>

          <motion.button
            onClick={() => close(false)}
            whileHover={{ scale: 1.05, rotate: 90 }}
            whileTap={{ scale: 0.92 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl"
          >
            ✕
          </motion.button>
        </div>

        {/* MAIN LAYOUT → LEFT INFO / RIGHT LINKS */}
        <div className="relative z-10 flex h-full items-center px-10">

          {/* LEFT SIDE (branding / info panel) */}
          <div className="hidden md:flex flex-col justify-between h-[60vh] w-[35%] pr-10 border-r border-white/5">
            <div>
              <p className="text-neutral-500 text-xs tracking-[0.25em] uppercase">
                Explore
              </p>
              <h2 className="mt-3 font-unbounded text-xl text-white/80 leading-snug">
                Navigate through
                <br />
                our creative space
              </h2>
            </div>

            <div className="text-[10px] uppercase tracking-[0.3em] text-neutral-600">
              Arinova Studio • 2026
            </div>
          </div>

          {/* RIGHT SIDE (NAV LINKS) */}
          <div className="flex flex-1 justify-center md:justify-start md:pl-16">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col w-full max-w-2xl"
            >
              {tabs.map((tab, idx) => (
                <motion.div
                  key={idx}
                  variants={item}
                  className="group relative border-b border-white/10"
                >
                  <Link
                    href={tab.link}
                    onClick={() => close(false)}
                    className="flex items-center justify-between py-5"
                  >
                    {/* Left */}
                    <div className="flex items-center gap-6">
                      <span className="text-[10px] tracking-[0.3em] text-neutral-500">
                        {tab.number}
                      </span>

                      <div className="relative overflow-hidden">
                        <motion.h1
                          whileHover={{ y: -12 }}
                          className="font-unbounded text-4xl md:text-5xl font-black uppercase text-white"
                        >
                          {tab.title}
                        </motion.h1>

                        <motion.h1
                          initial={{ y: "100%" }}
                          whileHover={{ y: 0 }}
                          className="absolute top-0 left-0 font-unbounded text-4xl md:text-5xl font-black uppercase text-neutral-500"
                        >
                          {tab.title}
                        </motion.h1>
                      </div>
                    </div>

                    {/* Arrow */}
                    <div className="hidden md:block text-neutral-600 group-hover:text-white transition">
                      →
                    </div>
                  </Link>

                  {/* underline */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    className="absolute bottom-0 left-0 h-[1px] w-full origin-left bg-white"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default NavbarOptions;