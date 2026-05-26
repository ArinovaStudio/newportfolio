"use client";

import Link from "next/link";
import Image from "next/image";
import { navLinks, legalLinks, socials, SITE_NAME } from "@/config";
import { motion } from "framer-motion";
import { logo } from "@/config";
import texture from "@/public/assets/texture.png";
import LineRevealOnScroll from "./LineReveal";

// Import your custom hook
import { useFooterExpand } from "@/animations";

export default function Footer() {
  const { containerRef, expandDivRef, footerContentRef } = useFooterExpand();

  return (
    <>
      <div ref={containerRef} className="w-full h-screen pointer-events-none bg-transparent" />

      <div
        ref={expandDivRef}
        className="fixed bottom-0 left-1/2 -translate-x-1/2 z-50 overflow-hidden bg-background text-white will-change-transform"
      >
        {/* 3. YOUR EXACT FOOTER */}
        {/* Swapped min-h-screen for exact w-screen and h-screen so the inner layout never squishes */}
        <footer
          ref={footerContentRef}
          className="relative flex h-screen w-screen flex-col border-t border-white/10"
        >
          {/* Background Texture */}
          <div className="absolute inset-0 opacity-[0.1]">
            <Image
              src={texture}
              alt="Texture Background"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative z-10 mx-auto flex w-full max-w-8xl flex-1 flex-col justify-between px-6 py-10 md:px-10 h-full">
            {/* TOP */}
            <div className="flex flex-1 flex-col justify-between gap-16 lg:flex-row lg:gap-24 mt-12">
              {/* LEFT */}
              <div className="flex max-w-xl flex-col justify-between">
                <div>
                  {/* Logo */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true }}
                    className="flex items-center gap-5"
                  >
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 1, ease: "linear" }}
                      className="relative h-16 w-16 overflow-hidden rounded-full border border-white/10"
                    >
                      <Image
                        src={logo.src}
                        alt="Arinova Logo"
                        width={logo.width}
                        height={logo.height}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>

                    <div>
                      <h2 className="font-unbounded text-2xl font-black uppercase tracking-[0.15em]">
                        {SITE_NAME}
                      </h2>
                      <p className="mt-1 text-xs uppercase tracking-[0.3em] text-neutral-500">
                        Creative Studio
                      </p>
                    </div>
                  </motion.div>

                  {/* Description */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1,
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true }}
                    className="mt-10 max-w-lg text-base leading-relaxed text-neutral-400 md:text-lg"
                  >
                    <LineRevealOnScroll
                      lineLength={100}
                      text={`We craft premium digital experiences, immersive brands, cinematic visuals, and high-performance websites that transform ambitious ideas into unforgettable identities.`}
                    />
                  </motion.div>
                </div>

                {/* Contact */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.2,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: true }}
                  className="mt-10 flex flex-col gap-3"
                >
                  <Link
                    href="mailto:support@arinova.studio"
                    className="group flex cursor-none items-center gap-2 text-neutral-400 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40 transition-all duration-300 group-hover:w-6" />
                    support@arinova.studio
                  </Link>

                  <Link
                    href="tel:+916296900966"
                    className="group flex cursor-none items-center gap-2 text-neutral-400 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40 transition-all duration-300 group-hover:w-6" />
                    +91 62969 00966
                  </Link>
                </motion.div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col justify-between items-start gap-16 lg:items-end">
                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: true }}
                  className="text-left lg:text-right"
                >
                  <p className="mb-4 text-xs uppercase tracking-[0.35em] text-neutral-500">
                    Let’s Build Something Exceptional
                  </p>

                  <h2 className="font-unbounded text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-7xl lg:text-[8rem]">
                    <LineRevealOnScroll text={`Let’s Talk`} />
                  </h2>

                  <motion.div
                    whileHover={{ x: 8 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="mt-8 inline-flex"
                  >
                    <Link
                      href="/contact"
                      className="group relative overflow-hidden rounded-full border border-white/10 px-8 py-4 text-sm uppercase tracking-[0.12em]"
                    >
                      <span className="relative z-10 transition-colors duration-500 group-hover:text-black">
                        Start a Project
                      </span>
                      <span className="absolute inset-0 translate-y-full bg-white transition-transform duration-500 group-hover:translate-y-0" />
                    </Link>
                  </motion.div>
                </motion.div>

                {/* Navigation */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 1 }}
                  viewport={{ once: true }}
                  className="flex flex-wrap justify-start gap-x-10 gap-y-4 lg:justify-end"
                >
                  {navLinks.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08, duration: 0.6 }}
                      viewport={{ once: true }}
                    >
                      <Link
                        href={item.href}
                        className="group relative overflow-hidden font-unbounded text-sm uppercase tracking-[0.25em] text-neutral-500 transition-colors duration-300 hover:text-white"
                      >
                        {item.title}
                        <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* BOTTOM */}
            <div className="mt-12 flex flex-col gap-6">
              <div className="h-px bg-white/15" />

              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                {/* Legal */}
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {legalLinks.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="cursor-none text-sm uppercase tracking-[0.2em] text-neutral-500 transition-colors duration-300 hover:text-white"
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>

                {/* Socials */}
                <div className="flex items-center gap-4">
                  {socials.map(({ icon: Icon, href, label }, idx) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08, duration: 0.5 }}
                      viewport={{ once: true }}
                    >
                      <Link
                        href={href}
                        aria-label={label}
                        className="group flex h-12 w-12 cursor-none items-center justify-center rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
                      >
                        <motion.div
                          whileHover={{ scale: 1.15, rotate: 8 }}
                          whileTap={{ scale: 0.9 }}
                          transition={{ type: "spring", stiffness: 250 }}
                        >
                          <Icon size={18} />
                        </motion.div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="h-px bg-white/15" />

              {/* Copyright */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                viewport={{ once: true }}
                className="pt-2 text-center"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-neutral-600">
                  © 2026 {SITE_NAME} — All Rights Reserved
                </p>
              </motion.div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}