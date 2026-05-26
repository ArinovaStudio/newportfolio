"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Asterisk } from "lucide-react";
import ApprochCard from "./approach/ApproachCard";
import core from "@/public/icons/compass.png";
import audiance from "@/public/icons/audiance.jpg";
import stratergies from "@/public/icons/stratergies.jpg";
import experience from "@/public/icons/design.jpg";
import code from "@/public/icons/code.jpg";
import launch from "@/public/icons/launch.jpg";
import Products from "./approach/Products";
import Link from "next/link";

// Lenis smooth scroll implementation - FIXED FOR MOBILE
const useLenis = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const isTabletOrMobile = isTouchDevice || window.innerWidth < 1024;

    // Skip Lenis on mobile/tablet
    if (isTabletOrMobile) return;

    class Lenis {
      raf: number | null = null;
      scrollTop = 0;
      targetScrollTop = 0;
      ease = 0.075;

      constructor() {
        this.init();
      }

      init() {
        this.animate();
        window.addEventListener("wheel", this.onWheel);
      }

      onWheel = (e: WheelEvent) => {
        this.targetScrollTop += e.deltaY;
        this.targetScrollTop = Math.max(
          0,
          Math.min(
            this.targetScrollTop,
            document.body.scrollHeight - window.innerHeight
          )
        );
      };

      animate = () => {
        this.scrollTop += (this.targetScrollTop - this.scrollTop) * this.ease;
        window.scrollTo(0, this.scrollTop);
        this.raf = requestAnimationFrame(this.animate);
      };

      destroy() {
        if (this.raf) cancelAnimationFrame(this.raf);
        window.removeEventListener("wheel", this.onWheel);
      }
    }

    const lenis = new Lenis();
    return () => lenis.destroy();
  }, []);
};

const cards = [
  {
    id: 1,
    title: "Discover the Core",
    description:
      "We dive deep into your brand's essence to uncover your story, purpose, and unique strengths.",
    image: core,
  },
  {
    id: 2,
    title: "Decode the Audience",
    description:
      "We study your audience to reveal what drives their decisions and how to connect meaningfully.",
    image: audiance,
  },
  {
    id: 3,
    title: "Define the Strategy",
    description:
      "We craft a smart, actionable roadmap aligning your goals with real audience insights.",
    image: stratergies,
  },
  {
    id: 4,
    title: "Design the Experience",
    description:
      "We turn insights into stunning visuals and seamless digital experiences that people love.",
    image: experience,
  },
  {
    id: 5,
    title: "Develop & Refine",
    description:
      "We build with precision and optimize for speed, scalability, and flawless performance.",
    image: code,
  },
  {
    id: 6,
    title: "Launch & Elevate",
    description:
      "We launch your project strategically, track results, and evolve continuously for lasting growth.",
    image: launch,
  },
  {
    id: 7,
    title: "Launch & Elevate",
    description:
      "We launch your project strategically, track results, and evolve continuously for lasting growth.",
    image: launch,
  },
];

const ApproachScroll: React.FC = () => {
  useLenis();

  const containerRef = useRef<HTMLDivElement | null>(null);

  // Safe check for window to decide offset
  const isMobile =
    typeof window !== "undefined" ? window.innerWidth < 1024 : false;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"] ,
  });

  // Header fade
  const headerOpacity = useTransform(scrollYProgress, [0.7, 0.85], [1, 0]);

  const scale = useTransform(scrollYProgress, [0.1, 0.25], [0.8, 0.6]);
  const leftTextX = useTransform(scrollYProgress, [0.1, 0.25], [0, -100]);
  const rightTextX = useTransform(scrollYProgress, [0.1, 0.25], [0, 100]);
  const textOpacity = useTransform(scrollYProgress, [0.7, 0.85], [1, 0]);
  const pos = useTransform(scrollYProgress, [0.1, 0.25], [-100, -350]);

  const cardAppearScale = useTransform(scrollYProgress, [0.15, 0.22], [0, 1]);
  const cardAppearOpacity = useTransform(
    scrollYProgress,
    [0.15, 0.22],
    [0, 1]
  );

  const card1Opacity = useTransform(
    scrollYProgress,
    [0.25, 0.28, 0.35, 0.38],
    [1, 1, 1, 0]
  );
  const card2Opacity = useTransform(
    scrollYProgress,
    [0.35, 0.38, 0.45, 0.48],
    [0, 1, 1, 0]
  );
  const card3Opacity = useTransform(
    scrollYProgress,
    [0.45, 0.48, 0.55, 0.58],
    [0, 1, 1, 0]
  );
  const card4Opacity = useTransform(
    scrollYProgress,
    [0.55, 0.58, 0.65, 0.68],
    [0, 1, 1, 0]
  );
  const card5Opacity = useTransform(
    scrollYProgress,
    [0.65, 0.68, 0.75, 0.78],
    [0, 1, 1, 0]
  );
  const card6Opacity = useTransform(
    scrollYProgress,
    [0.75, 0.78, 0.85, 1],
    [0, 1, 1, 1]
  );
  const card7Opacity = useTransform(
    scrollYProgress,
    [0.75, 0.8, 0.84, 0.87],
    [0, 0, 1, 1]
  );

  const lastCardScale = useTransform(scrollYProgress, [0.75, 0.87], [1, 5]);
  const lastCardBorderRadius = useTransform(
    scrollYProgress,
    [0.85, 1],
    [24, 0]
  );
  const finalTextOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);

  const cardOpacities = [
    card1Opacity,
    card2Opacity,
    card3Opacity,
    card4Opacity,
    card5Opacity,
    card6Opacity,
    card7Opacity,
  ];

  return (
    <div ref={containerRef} className="relative md:min-h-[800vh] min-h-[600vh]">
      <div className="sticky top-0 h-screen w-screen overflow-hidden bg-background flex items-center justify-center">
        {/* Header */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 capitalize text-xl text-gray-400 flex justify-center items-center gap-2 z-20"
          style={{
            y: pos,
            opacity: headerOpacity,
          }}
        >
          <Asterisk className="text-gray-400" size={28} />
          <p className="font-dm">From Concept to Launch</p>
        </motion.div>

        {/* Left Text */}
        <motion.div
          className="absolute sm:left-20 left-10 text-white z-10"
          style={{ x: leftTextX, opacity: textOpacity, scale: scale }}
        >
          <h1 className="text-3xl sm:text-7xl -ml-6 sm:ml-0 font-stretch uppercase leading-tight">
            Your Ideas
            <br />
            Into Bbrand
          </h1>
        </motion.div>

        {/* Right Text */}
        <motion.div
          className="absolute right-20 text-white z-10"
          style={{ x: rightTextX, opacity: textOpacity, scale: scale }}
        >
          <h1 className="text-3xl sm:text-7xl mt-44 -ml-40 sm:ml-0 sm:mt-0 font-stretch uppercase leading-tight">
            Transform
            <br />
            Stories
          </h1>
        </motion.div>

        {/* Card stack */}
        <motion.div
          className="relative w-[90%] h-[400px] sm:w-[500px] sm:h-[600px] flex items-center justify-center"
          style={{
            scale: cardAppearScale,
            opacity: cardAppearOpacity,
          }}
        >
          {cards.map((card, index) => {
            const isLast = index === cards.length - 1;

            return (
              <motion.div
                key={card.id}
                className="absolute w-full h-[500px] sm:w-[450px] sm:h-[560px] rounded-xl bg-white p-3.5 flex items-center justify-center"
                style={{
                  scale: isLast ? lastCardScale : 1,
                  borderRadius: isLast ? lastCardBorderRadius : 24,
                  opacity: cardOpacities[index],
                  zIndex: 10 + index,
                }}
              >
                {!isLast ? (
                  <ApprochCard
                    id={card.id}
                    description={card.description}
                    title={card.title}
                    image={card.image}
                  />
                ) : (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center flex-col bg-white"
                    style={{
                      opacity: finalTextOpacity,
                      borderRadius: lastCardBorderRadius,
                    }}
                  >
                    <p className="text-xs font-bold text-center text-black font-space capitalize scale-[0.25] sm:scale-100">
                      We don&apos;t only help businesses thrive <br />
                      <span className="font-unbounded">
                        we craft our own products as well.
                      </span>
                    </p>

                    <Products />
                    <Link
                      href="/products"
                      className="text-xs scale-50 font-space text-right w-[37vw] text-black uppercase font-medium"
                    >
                      View all
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default ApproachScroll;