"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll } from "framer-motion";
import Lenis from "lenis";

import web_1 from "@/public/assets/services/web_1.jpg";
import web_2 from "@/public/assets/services/web_2.png";
import web_3 from "@/public/assets/services/web_3.jpg";

import app_1 from "@/public/assets/services/app_1.jpg";
import app_2 from "@/public/assets/services/app_2.jpg";
import app_3 from "@/public/assets/services/app_3.png";

import sw_1 from "@/public/assets/services/software_1.jpg";
import sw_2 from "@/public/assets/services/software_2.jpg";
import sw_3 from "@/public/assets/services/software_3.jpg";

import ui_1 from "@/public/assets/services/ui.jpg";
import ui_2 from "@/public/assets/services/ui_2.jpg";
import ui_3 from "@/public/assets/services/ui_3.jpg";

import ani_1 from "@/public/assets/services/ani_1.jpg";
import ani_2 from "@/public/assets/services/ani_2.jpg";
import ani_3 from "@/public/assets/services/ani_3.jpg";

import cs_1 from "@/public/assets/services/cyber_1.png";
import cs_2 from "@/public/assets/services/cyber_2.jpg";
import cs_3 from "@/public/assets/services/cyber_3.jpg";

import ec_1 from "@/public/assets/services/ec_1.jpg";
import ec_2 from "@/public/assets/services/ec_2.jpg";
import ec_3 from "@/public/assets/services/ec_3.jpg";

import pd_1 from "@/public/assets/services/pd_1.jpg";
import pd_2 from "@/public/assets/services/pd_2.jpg";
import pd_3 from "@/public/assets/services/pd_2.png";

import ai_1 from "@/public/assets/services/ai_1.png";
import ai_2 from "@/public/assets/services/ai_2.png";
import ai_3 from "@/public/assets/services/ai_3.jpeg";
import { StaticImageData } from "next/image";
import LineRevealOnScroll from "../LineReveal";

interface ServiceImages {
  [key: string]: string[];
}

function Services() {
  const [currentView, setCurrentView] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const services: string[] = [
    "Website Development",
    "Mobile App Development",
    "Software Tools",
    "UI/UX Design",
    "3D Animation",
    "AI/ML",
    "Cyber Security",
    "E-commerce Platforms",
    "Product Design",
  ];

  const serviceImages: Record<string, StaticImageData[]> = {
    "Website Development": [web_1, web_2, web_3],
    "Mobile App Development": [app_1, app_2, app_3],
    "Software Tools": [sw_1, sw_2, sw_3],
    "UI/UX Design": [ui_1, ui_2, ui_3],
    "3D Animation": [ani_1, ani_2, ani_3],
    "AI/ML": [ai_1, ai_2, ai_3],
    "Cyber Security": [cs_1, cs_2, cs_3],
    "E-commerce Platforms": [ec_1, ec_2, ec_3],
    "Product Design": [pd_1, pd_2, pd_3],
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest: number) => {
      const section = Math.min(
        Math.floor(latest * services.length),
        services.length - 1
      );
      setCurrentView(section);
    });

    return () => unsubscribe();
  }, [scrollYProgress, services.length]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const getRandomPosition = (index: number): { x: string; y: string } => {
    const seed = index * 1234;
    const positions = [
      { x: "10%", y: "15%" },
      { x: "80%", y: "20%" },
      { x: "15%", y: "70%" },
      { x: "75%", y: "65%" },
      { x: "85%", y: "40%" },
      { x: "20%", y: "80%" },
    ];
    return positions[seed % positions.length];
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${services.length * 100}vh` }}
    >
      <div className="px-6 md:px-16 lg:px-24">
        <p className="text-neutral-500 text-xs md:text-sm mb-3 uppercase tracking-[0.3em]">
          <LineRevealOnScroll text="Our Track Record" />
        </p>

        <h1 className="text-4xl md:text-7xl lg:text-8xl font-medium uppercase mb-4 text-white">
          <LineRevealOnScroll text="Services" />
        </h1>

        <p className="text-neutral-500 text-base md:text-xl leading-relaxed max-w-2xl">
          <LineRevealOnScroll text="Services Provided By Us." />
        </p>
      </div>
      <div className="sticky top-0 w-screen h-screen flex overflow-hidden">

        {/* LEFT SIDE - PARAGRAPH TEXT */}
        <div className="w-1/2 h-full flex items-center justify-center px-10">

          <motion.p className="text-sm md:text-3xl flex flex-wrap gap-2 leading-[2] tracking-[1.5] text-neutral-500 max-w-xl">
            {services.map((item: string, index: number) => {
              const isActive = currentView === index;
              const isLast = index === services.length - 1;

              return (
                <motion.span
                  key={item}
                  animate={{
                    color: isActive ? "#ffffff" : "var(--background)",
                    textShadow: isActive
                      ? "0px 0px 18px rgba(255,255,255,0.6)"
                      : "none",
                    scale: isActive ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                  className="inline-block transition-all"
                >
                  {item}
                  {!isLast && ", "}
                  {isLast && "."}
                </motion.span>
              );
            })}
          </motion.p>
        </div>

        {/* RIGHT SIDE - IMAGES */}
        <div className="w-1/2 h-full relative flex items-center justify-center">
          {services.map((service, index) => {
            const isActive = currentView === index;

            return (
              <motion.div
                key={service}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 0.9,
                  rotate: isActive ? 0 : 8,
                }}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
                className="absolute w-[70%] h-[70%] overflow-hidden"
              >
                {serviceImages[service][0] && (
                  <img
                    src={serviceImages[service][0].src}
                    alt={service}
                    className="w-full h-full object-cover"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Services;
