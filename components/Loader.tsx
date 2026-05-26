"use client";

import { AppStore } from "@/store/AppStore";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const BOX_SIZE = 100;

export default function ShatterLoader({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const {makeReady} = AppStore();
  const [phase, setPhase] = useState<
    "loading" | "explode" | "done"
  >("loading");

  const [windowSize, setWindowSize] = useState({
    w: 0,
    h: 0,
  });

  const [progress, setProgress] = useState(0);

  // 1. HYDRATION SAFE
  useEffect(() => {
    setWindowSize({
      w: window.innerWidth,
      h: window.innerHeight,
    });

    const handleResize = () =>
      setWindowSize({
        w: window.innerWidth,
        h: window.innerHeight,
      });

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  // 2. SIMULATED LOADING
  useEffect(() => {
    let start = 0;

    const interval = setInterval(() => {
      start += Math.random() * 8;

      if (start >= 100) {
        start = 100;

        setProgress(100);

        clearInterval(interval);

        // WAIT A LITTLE SO 100% STAYS STATIC
        setTimeout(() => {
          setPhase("explode");
        }, 800);
        setTimeout(()=>{
          makeReady();
        },1500);
        return;
      }

      setProgress(Math.floor(start));
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // PROGRESS ANIMATION
  useEffect(() => {
    let start = 0;

    const interval = setInterval(() => {
      start += Math.random() * 8;

      if (start >= 100) {
        start = 100;
        clearInterval(interval);
      }

      setProgress(Math.floor(start));
    }, 120);

    return () => clearInterval(interval);
  }, []);

  // 3. COMPLETE
  useEffect(() => {
    if (phase !== "explode") return;

    const cleanup = setTimeout(() => {
      setPhase("done");
      onComplete?.();
    }, 1500);

    return () => clearTimeout(cleanup);
  }, [phase, onComplete]);

  // GRID
  const cols =
    windowSize.w > 0
      ? Math.ceil(windowSize.w / BOX_SIZE)
      : 0;

  const rows =
    windowSize.h > 0
      ? Math.ceil(windowSize.h / BOX_SIZE)
      : 0;

  // BOXES
  const boxes = useMemo(() => {
    if (cols === 0 || rows === 0) return [];

    return Array.from({
      length: rows * cols,
    }).map((_, i) => {
      const row = Math.floor(i / cols);
      const col = i % cols;

      const centerCol = cols / 2;
      const centerRow = rows / 2;

      const distToCenter = Math.sqrt(
        Math.pow(col - centerCol, 2) +
        Math.pow(row - centerRow, 2)
      );

      const moveOnX = Math.random() > 0.5;

      const distance =
        (Math.random() - 0.5) * 400;

      return {
        id: i,
        delay:
          distToCenter * 0.03 +
          Math.random() * 0.05,
        moveX: moveOnX ? distance : 0,
        moveY: moveOnX ? 0 : distance,
      };
    });
  }, [cols, rows]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="shatter-loader"
          className="fixed inset-0 z-[99999] h-full w-full overflow-hidden pointer-events-none"
        >
          {/* CENTER IMAGE */}
          {phase === "loading" && (
            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center"
              exit={{
                opacity: 0,
                scale: 1.05,
              }}
              transition={{
                duration: 0.4,
              }}
            >
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative h-[420px] w-[420px] overflow-hidden rounded-[2.5rem]"
              >
                {/* IMAGE */}
                <Image
                  src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop"
                  alt="Loader"
                  fill
                  className="object-cover"
                />

                {/* MOVING SHATTER BOXES */}
                {Array.from({ length: 8 }).map((_, i) => {
                  const positions = [
                    {
                      x: Math.random() * 460,
                      y: Math.random() * 460,
                    },
                    {
                      x: Math.random() * 460,
                      y: Math.random() * 460,
                    },
                    {
                      x: Math.random() * 460,
                      y: Math.random() * 460,
                    },
                    {
                      x: Math.random() * 460,
                      y: Math.random() * 460,
                    },
                  ];

                  return (
                    <motion.div
                      key={i}
                      animate={{
                        x: positions.map((p) => p.x),
                        y: positions.map((p) => p.y),
                      }}
                      transition={{
                        duration: 4 + Math.random() * 2,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      }}
                      className="absolute h-28 w-28 bg-black"
                    />
                  );
                })}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-black/10" />
              </motion.div>
            </motion.div>
          )}

          {/* GRID */}
          <div
            className="absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${cols}, ${BOX_SIZE}px)`,
              gridTemplateRows: `repeat(${rows}, ${BOX_SIZE}px)`,
            }}
          >
            {boxes.map((box) => (
              <motion.div
                key={box.id}
                className="origin-center border border-black/10 bg-black"
                initial={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                }}
                animate={
                  phase === "explode"
                    ? {
                      opacity: 0,
                      scale: 0.2,
                      x: box.moveX,
                      y: box.moveY,
                    }
                    : {}
                }
                transition={{
                  duration: 0.8,
                  delay: box.delay,
                  ease: [0.32, 0, 0.67, 0],
                }}
              />
            ))}
          </div>

          {/* BOTTOM CENTER PROGRESS BAR */}
          <div className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2">
            <div className="h-[2px] w-[200px] overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-white"
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  ease: "easeOut",
                  duration: 0.2,
                }}
              />
            </div>
          </div>

          {/* BOTTOM RIGHT PROGRESS */}
          <motion.div
            className="absolute bottom-8 right-8 z-30 text-5xl font-black tracking-tight text-white md:text-7xl"
          >
            {progress}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}