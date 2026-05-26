"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCursor } from "@/elements/CursorContext";
import LineRevealOnScroll from "../LineReveal";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* =========================
   MOCK DATA
========================= */

const mockCaseStudies = [
  {
    _id: "1",
    title: "Arinova Studio",
    miniDescription: "scale conversion rate through redesign system",
    percentage: 68,
    businessName: "Arinova",
    mainImage:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200",
    stats: [
      { key: "Engagement", value: "+240%" },
      { key: "CTR", value: "+120%" },
      { key: "Bounce Rate", value: "-45%" },
      { key: "Retention", value: "+80%" },
    ],
  },
  {
    _id: "2",
    title: "Nova Commerce",
    miniDescription: "ecommerce UX optimization for higher sales",
    percentage: 52,
    businessName: "Nova",
    mainImage:
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1200",
    stats: [
      { key: "Revenue", value: "+180%" },
      { key: "Orders", value: "+95%" },
      { key: "AOV", value: "+34%" },
      { key: "Conversion", value: "+61%" },
    ],
  },
  {
    _id: "3",
    title: "Pulse Finance",
    miniDescription: "fintech onboarding redesign for user activation",
    percentage: 74,
    businessName: "Pulse",
    mainImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
    stats: [
      { key: "Signups", value: "+310%" },
      { key: "Activation", value: "+140%" },
      { key: "Drop-off", value: "-60%" },
      { key: "Trust Score", value: "+88%" },
    ],
  },
];

/* =========================
   COMPONENT
========================= */

export default function CaseStudiesScroll() {
  const [caseStudies] = useState(mockCaseStudies);

  const [active, setActive] = useState(0);

  const { setCursor } = useCursor();

  /* =========================
     AUTO SLIDER
  ========================= */

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) =>
        prev === caseStudies.length - 1
          ? 0
          : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [caseStudies.length]);

  const study = caseStudies[active];

  return (
    <div className="min-h-screen bg-background text-white font-dm overflow-hidden">
      {/* HEADER */}
      <div className="px-6 md:px-16 lg:px-24 pt-12 pb-20">
        <p className="text-gray-400 text-sm md:text-base mb-4 font-unbounded font-light">
          <LineRevealOnScroll text={"✳ Our Track Record"} />
        </p>

        <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold mb-2 uppercase">
          <LineRevealOnScroll text="Case Studies" />
        </h1>

        <LineRevealOnScroll
          text="How We Helped Businesses To Increase Metrics."
          lineLength={18}
          className="text-gray-400 text-xl md:text-2xl italic"
        />
      </div>

      {/* SLIDER */}
      <div className="px-6 md:px-16 lg:px-24 pb-24">
        {/* TOP CONTROLS */}
        <div className="flex items-center justify-between mb-14">
          {/* Slide Tabs */}
          <div className="flex flex-wrap gap-3">
            {caseStudies.map((item, i) => (
              <button
                key={item._id}
                onClick={() => setActive(i)}
                className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${i === active
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-gray-400 hover:text-white"
                  }`}
              >
                {item.businessName}
              </button>
            ))}
          </div>

          {/* Arrow Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={() =>
                setActive((prev) =>
                  prev === 0 ? caseStudies.length - 1 : prev - 1
                )
              }
              className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors duration-300"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() =>
                setActive((prev) =>
                  prev === caseStudies.length - 1 ? 0 : prev + 1
                )
              }
              className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={study._id}
            initial={{
              opacity: 0,
              filter: "blur(20px)",
              scale: 0.92,
              y: 60,
            }}
            animate={{
              opacity: 1,
              filter: "blur(0px)",
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              filter: "blur(12px)",
              scale: 1.04,
              y: -40,
            }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -60, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.7 }}
                className="text-gray-400 text-sm uppercase tracking-widest mb-3"
              >
                We Helped{" "}
                <span className="text-white">{study.title}</span>{" "}
                {study.miniDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.9, letterSpacing: "-0.12em" }}
                animate={{ opacity: 1, y: 0, scale: 1, letterSpacing: "-0.04em" }}
                transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="text-6xl md:text-8xl font-bold font-unbounded mb-2"
              >
                {study.percentage}%
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="w-12 h-px bg-white/20 mb-8"
              />

              <div className="grid grid-cols-2 gap-3">
                {study.stats.map((s, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 35, scale: 0.9, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    transition={{
                      delay: 0.45 + idx * 0.1,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="py-4 transition-colors"
                  >
                    <div className="text-2xl md:text-3xl font-semibold font-unbounded text-white leading-none">
                      {s.value}
                    </div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mt-1.5">
                      {s.key}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              onMouseEnter={() =>
                setCursor(
                  "label",
                  study.businessName
                )
              }
              onMouseLeave={() =>
                setCursor("default")
              }
              initial={{
                opacity: 0,
                x: 80,
                rotate: -6,
                scale: 0.85,
                filter: "blur(20px)",
              }}
              animate={{
                opacity: 1,
                x: 0,
                rotate: 0,
                scale: 1,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                x: 50,
                rotate: 4,
                scale: 1.08,
              }}
              transition={{
                duration: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full flex justify-center lg:justify-end"
            >
              <motion.div
                initial={{
                  scale: 1.15,
                }}
                animate={{
                  scale: 1,
                  y: [0, -10, 0],
                }}
                transition={{
                  scale: {
                    duration: 1.2,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  y: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="w-full max-w-[420px] md:max-w-[480px] lg:max-w-[520px]"
              >
                <svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 545 725"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="xMidYMid slice"
                  className="w-full h-auto max-h-[550px]"
                >
                  <defs>
                    <clipPath id={`imageClip-${active}`}>
                      <path d="M0 0H397.396L471.938 65.1907L545 135.32V725H114.529L55.5 667.318L0 609.435V0Z" />
                    </clipPath>

                    <filter id={`grayscale-${active}`}>
                      <feColorMatrix
                        type="saturate"
                        values="0"
                      />
                    </filter>
                  </defs>

                  <image
                    href={study.mainImage}
                    width="545"
                    height="725"
                    clipPath={`url(#imageClip-${active})`}
                    filter={`url(#grayscale-${active})`}
                    preserveAspectRatio="xMidYMid slice"
                  />
                </svg>
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* BOTTOM PAGER */}
        <div className="flex items-center gap-3 mt-14">
          {caseStudies.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-[3px] rounded-full transition-all duration-500 ${i === active
                ? "w-16 bg-white"
                : "w-6 bg-gray-700 hover:bg-gray-500"
                }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}