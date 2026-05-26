
"use client";
import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useRef, useState } from "react";
import { AppStore } from "@/store/AppStore";
import RetroGrid from "../retro-grid";
import { useHeroPerspectiveCompression } from "@/animations";
const letters = [
  {
    char: "A",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    char: "R",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop",
  },
  {
    char: "I",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    char: "N",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    char: "O",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1200&auto=format&fit=crop",
  },
  {
    char: "V",
    image:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=1200&auto=format&fit=crop",
  },
  {
    char: "A",
    image:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1200&auto=format&fit=crop",
  },
];

function Letter({
  char,
  image,
}: {
  char: string;
  image: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready } = AppStore();
  const [hovered, setHovered] = useState(false);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, {
    stiffness: 180,
    damping: 16,
  });

  const smoothRotateY = useSpring(rotateY, {
    stiffness: 180,
    damping: 16,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const bounds = ref.current?.getBoundingClientRect();

    if (!bounds) return;

    const x = e.clientX - bounds.left;
    const y = e.clientY - bounds.top;

    const xPercent = (x / bounds.width - 0.5) * 2;
    const yPercent = (y / bounds.height - 0.5) * 2;

    rotateY.set(xPercent * 18);
    rotateX.set(yPercent * -18);
  };

  const reset = () => {
    setHovered(false);

    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={reset}
      initial={{ opacity: 0, y: 120, rotateX: -40, filter: "blur(10px)" }}
      animate={ready ? { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" } : {}}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformPerspective: 1400,
        transformStyle: "preserve-3d",
      }}
      className="hero-letter relative flex items-center justify-center"
    >

      {/* 🟢 NEW: PIXEL BURST GRID */}
      {/* This invisible grid of 25 pixels sits over the letter waiting to explode */}
      <div className="absolute inset-0 pointer-events-none z-50 grid grid-cols-5 grid-rows-5 place-items-center p-[5%]">
        {Array.from({ length: 25 }).map((_, i) => (
          <span
            key={i}
            className="pixel w-2 h-2 md:w-3 md:h-3 rounded-full bg-foreground opacity-0"
          />
        ))}
      </div>

      {/* 🟢 NEW: GSAP WRAPPER */}
      {/* GSAP will fade this entire wrapper out, so Framer Motion's animations inside aren't interrupted */}
      <div className="char-text relative flex items-center justify-center">

        {/* NORMAL TEXT */}
        <motion.span
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="absolute text-[14vw] font-black uppercase leading-none tracking-[-0.1em] text-foreground pr-[0.05em]"
        >
          {char.split("").map((piece, i) => (
            <span key={i} className="inline-block">
              {piece}
            </span>
          ))}
        </motion.span>

        {/* IMAGE MASK TEXT */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="relative text-[14vw] font-black uppercase leading-none tracking-[-0.1em] text-transparent"
        >
          <motion.span
            className="relative z-10 bg-clip-text text-transparent pr-[0.15em]"
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "140%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextStroke: "1px rgba(255,255,255,0.08)",
            }}
            animate={{
              backgroundPosition: hovered
                ? ["50% 50%", "55% 45%", "45% 55%", "50% 50%"]
                : "50% 50%",
              backgroundSize: hovered ? ["140%", "155%", "145%", "140%"] : "140%",
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {char}
          </motion.span>
        </motion.div>
      </div>

    </motion.div>
  );
}

export default function ArinovaHero() {
  const { lettersWrapperRef, sectionRef, studioRef } = useHeroPerspectiveCompression();
  return (
    <section ref={sectionRef} className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      {/* MAIN WRAPPER (Relative to contain the absolute Studio text) */}
      <div className="relative z-10 flex items-center justify-center">

        {/* OVERLAY TEXT (Absolute) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.4,
          }}
          ref={studioRef}
          className="pointer-events-none absolute z-20 flex items-center justify-center mix-blend-difference"
        >
          {/* Feel free to adjust the font style here (e.g., cursive/serif or wide tracked text) */}
          <span className="font-serif text-4xl italic z-30 tracking-widest text-background md:text-[10vw]">
            Studio
          </span>
        </motion.div>

        {/* ARINOVA LETTERS */}
        <div ref={lettersWrapperRef} className="flex items-center justify-center gap-2 md:gap-3">
          {letters.map((letter, index) => (
            <Letter
              key={index}
              char={letter.char}
              image={letter.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}