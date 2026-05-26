"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import NavbarOptions from "./NavbarOptions";
import Image from "next/image";
import {Link} from "next-view-transitions";
import { logo } from "@/config";

function Navbar() {
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollY } = useScroll();

  // Navbar hide on scroll down
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;

    if (latest > previous && latest > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    setScrolled(latest > 40);
  });

  // Prevent body scroll when menu open
  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [visible]);

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        initial={{ y: -120 }}
        animate={{
          y: hidden ? -120 : 0,
        }}
        transition={{
          duration: 0.7,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="fixed left-0 top-0 z-[1000] w-full px-4 py-4 sm:px-8 md:px-10"
      >
        <motion.div
          animate={{
            width: scrolled ? "92%" : "100%",
            backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
            backgroundColor: scrolled
              ? "rgba(0,0,0,0.35)"
              : "rgba(0,0,0,0)",
            borderColor: scrolled
              ? "rgba(255,255,255,0.08)"
              : "rgba(255,255,255,0)",
          }}
          transition={{
            duration: 0.5,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="mx-auto flex items-center justify-between rounded-full border px-4 py-3 sm:px-6"
        >
          {/* LEFT */}
          <div className="flex items-center gap-4">
            {/* Logo */}
            <Link href="/" className="group relative block">
              <motion.div
                whileHover={{
                  rotate: 360,
                }}
                transition={{
                  duration: 1,
                  ease: "linear",
                }}
                className="relative h-12 w-12 overflow-hidden rounded-full border border-white/10 sm:h-14 sm:w-14"
              >
                {/* Glow */}
                <div className="absolute inset-0 z-10 bg-white/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <Image
                  src={logo.src}
                  alt="logo"
                  width={logo.width}
                  height={logo.height}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </Link>

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="hidden sm:block"
            >
              <h1 className="font-unbounded text-sm font-bold uppercase tracking-[0.25em] text-white">
                Arinova
              </h1>

              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                Creative Studio
              </p>
            </motion.div>
          </div>

          {/* CENTER NAV */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: scrolled ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="hidden items-center gap-8 lg:flex"
          >
            {["Home", "About", "Portfolio", "Blogs"].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -2 }}
                className="group relative overflow-hidden"
              >
                <Link
                  href={
                    item === "Home"
                      ? "/"
                      : `/${item.toLowerCase()}`
                  }
                  className="relative font-medium uppercase tracking-[0.2em] text-white/80 transition-colors duration-300 hover:text-white"
                >
                  {item}
                </Link>

                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{
                    duration: 0.4,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="mt-1 h-[1px] bg-white"
                />
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">
            {/* Small Status Dot */}
            {/* <motion.div
              animate={{
                scale: [0.5, 1, 0.5],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="hidden h-2.5 w-2.5 rounded-full bg-green-400 md:block"
            /> */}

            {/* MENU BUTTON */}
            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() => setVisible(true)}
              className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/5 backdrop-blur-xl sm:h-14 sm:w-14"
            >
              {/* Hover BG */}
              <motion.div
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.76, 0, 0.24, 1],
                }}
                className="absolute inset-0 bg-white"
              />

              {/* Hamburger */}
              <div className="relative z-10 flex flex-col gap-1.5">
                <motion.span
                  animate={
                    visible
                      ? {
                          rotate: 45,
                          y: 4,
                          backgroundColor: "#000",
                        }
                      : {backgroundColor: "white"}
                  }
                  className="h-[2px] w-6 rounded-full bg-white transition-all duration-500 group-hover:bg-black"
                />

                <motion.span
                  animate={
                    visible
                      ? {
                          rotate: -45,
                          y: -4,
                          backgroundColor: "#000",
                        }
                      : {backgroundColor: "white"}
                  }
                  className="h-[2px] w-6 rounded-full bg-white transition-all duration-500 group-hover:bg-black"
                />
              </div>
            </motion.button>
          </div>
        </motion.div>
      </motion.header>

      {/* MENU OVERLAY */}
      <AnimatePresence mode="wait">
        {visible && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: {
                duration: 0.5,
              },
            }}
            exit={{
              opacity: 0,
              transition: {
                duration: 0.4,
              },
            }}
          >
            <NavbarOptions close={setVisible} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;