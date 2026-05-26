"use client";

import { motion } from "framer-motion";

type Props = {
  text: string;
  className?: string;
  loaded?: boolean;
  lineLength?: number;
};

export default function LineRevealOnScroll({
  text,
  className,
  loaded = true,
  lineLength = 15,
}: Props) {
const cleanedText = text.replace(/\n/g, " ").trim();

const words = cleanedText.split(/\s+/);

const lines: string[] = [];

// lineLength = words per line now
for (let i = 0; i < words.length; i += lineLength) {
  lines.push(words.slice(i, i + lineLength).join(" "));
}
  // CONTAINER
  const container = {
    hidden: {},

    show: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  // LINE ANIMATION
  const line: any = {
    hidden: {
      y: "120%",
      opacity: 0,
      rotateX: 20,
      filter: "blur(8px)",
    },

    show: (i: number) => ({
      y: "0%",
      opacity: 1,
      rotateX: 0,
      filter: "blur(0px)",

      transition: {
        duration: 1,
        delay: i * 0.12, // 👈 line delay
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      whileInView={loaded ? "show" : "hidden"}
      viewport={{
        once: true,
        amount: 0.35,
      }}
      style={{
        perspective: 1000,
      }}
    >
      {lines.map((lineText, i) => (
        <span
          key={i}
          className="block overflow-hidden"
        >
          <motion.span
            custom={i}
            variants={line}
            transition={{delay: i*0.5}}
            className="inline-block will-change-transform"
          >
            {lineText}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}