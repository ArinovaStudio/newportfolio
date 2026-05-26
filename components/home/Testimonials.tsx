"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { idGrotesk } from "@/fonts";
import pic_1 from "@/public/assets/arinova.png";
import pic_2 from "@/public/assets/arinova.png";
import pic_3 from "@/public/assets/arinova.png";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import LineRevealOnScroll from "../LineReveal";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  website: string;
  image: any;
  quote: string;
  stats: {
    label: string;
    value: string;
    icon: React.ReactNode;
  }[];
};
const testimonials = [
  {
    id: 1,
    name: "Rohit Gunjal",
    role: "Founder",
    company: "NovaScale",
    website: "https://novascale.com",
    image: pic_1,
    quote:
      "ARINOVA completely transformed our SaaS platform. The new experience feels premium, faster, and far more scalable than before.",
    stats: [
      {
        label: "Conversion Boost",
        value: "+42%",
        icon: <TrendingUp size={18} />,
      },
      {
        label: "Load Speed",
        value: "0.9s",
        icon: <Zap size={18} />,
      },
      {
        label: "New Users",
        value: "+18K",
        icon: <Users size={18} />,
      },
      {
        label: "Global Reach",
        value: "32+",
        icon: <Globe size={18} />,
      },
    ],
  },

  {
    id: 2,
    name: "Khushi Shah",
    role: "Fitness Coach",
    company: "ElevateFit",
    website: "https://elevatefit.com",
    image: pic_2,
    quote:
      "The website finally reflects my brand properly. Clients trust the business more now and bookings increased immediately.",
    stats: [
      {
        label: "Bookings",
        value: "+63%",
        icon: <TrendingUp size={18} />,
      },
      {
        label: "Retention",
        value: "91%",
        icon: <Users size={18} />,
      },
      {
        label: "Page Speed",
        value: "1.1s",
        icon: <Zap size={18} />,
      },
      {
        label: "Countries",
        value: "14",
        icon: <Globe size={18} />,
      },
    ],
  },

  {
    id: 3,
    name: "Gaurav Pawar",
    role: "Brand Manager",
    company: "PixelForge",
    website: "https://pixelforge.com",
    image: pic_3,
    quote:
      "We’ve worked with multiple agencies before, but ARINOVA delivered something that genuinely felt world-class.",
    stats: [
      {
        label: "SEO Growth",
        value: "+210%",
        icon: <TrendingUp size={18} />,
      },
      {
        label: "Traffic",
        value: "+74K",
        icon: <Users size={18} />,
      },
      {
        label: "Performance",
        value: "98/100",
        icon: <Zap size={18} />,
      },
      {
        label: "Regions",
        value: "21",
        icon: <Globe size={18} />,
      },
    ],
  },
];

const fadeUp: any = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 120 : -120,
    scale: 0.96,
  }),

  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },

  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -120 : 120,
    scale: 0.96,
  }),
};
export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [progress, setProgress] = useState(0);

  const total = String(testimonials.length).padStart(2, "0");
  const padded = String(currentSlide + 1).padStart(2, "0");

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
    setProgress(0);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
    setProgress(0);
  };

  useEffect(() => {
    const duration = 6000;
    const interval = 50;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (interval / duration) * 100;

        if (next >= 100) {
          nextSlide();
          return 0;
        }

        return next;
      });
    }, interval);

    return () => clearInterval(progressInterval);
  }, [currentSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      opacity: 0,
      x: direction > 0 ? 80 : -80,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (direction: number) => ({
      opacity: 0,
      x: direction > 0 ? -80 : 80,
    }),
  };

  const active = testimonials[currentSlide];

  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-background text-white">


      <div className="relative z-10 px-6 py-10 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10%" }}
          >
            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.35em" }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="mb-4 font-dm text-xs uppercase tracking-[0.35em] text-[#9b5cff]"
            >
              Client Stories
            </motion.p>

            <LineRevealOnScroll
              text={`Real Results.`}
              className="max-w-4xl font-semibold text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
            />
            <LineRevealOnScroll
              text={`Real Businesses.`}
              className="max-w-4xl font-semibold text-4xl text-muted-foreground uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            viewport={{ once: true }}
            className="flex items-center gap-5"
          >
            <span className="font-unbounded text-sm tracking-[0.25em] text-neutral-600">
              <span className="text-white">{padded}</span>
              <span className="mx-2">/</span>
              {total}
            </span>

            <div className="flex gap-1">
              <motion.button
                whileHover={{ scale: 1.05, x: -2 }}
                whileTap={{ scale: 0.92 }}
                onClick={prevSlide}
                className="flex h-10 w-10 items-center justify-center text-neutral-400 transition-colors duration-300 hover:text-white"
              >
                <ChevronLeft size={18} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, x: 2 }}
                whileTap={{ scale: 0.92 }}
                onClick={nextSlide}
                className="flex h-10 w-10 items-center justify-center text-neutral-400 transition-colors duration-300 hover:text-white"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Main Card */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 lg:grid-cols-[360px_1fr]"
            >
              {/* LEFT */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative overflow-hidden border-b border-white/10 p-8 lg:border-b-0"
              >
                {/* Image */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative mx-auto aspect-square w-full max-w-[280px]"
                >
                  <Image
                    src={active.image}
                    alt={active.name}
                    fill
                    className="object-cover transition duration-700"
                  />

                  <motion.div
                    animate={{
                      opacity: [0.35, 0.6, 0.35],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                  />
                </motion.div>

                {/* Identity */}
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15,
                    duration: 0.7,
                  }}
                  className="mt-8 text-center"
                >
                  <LineRevealOnScroll
                    text={active.name}
                    className="font-unbounded text-2xl font-bold uppercase tracking-wide"
                  />

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-2 text-sm uppercase tracking-[0.25em] text-neutral-500"
                  >
                    {active.role}
                  </motion.p>
                </motion.div>

                {/* Company */}
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.2 }}
                  className="mt-8 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <motion.div
                      whileHover={{ rotate: 12, scale: 1.08 }}
                      className="flex shrink-0 h-9 w-9 items-center justify-center text-primary"
                    >
                      <Globe size={16} />
                    </motion.div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                        Business
                      </p>
                      <h4 className="font-semibold text-white text-sm truncate">
                        {active.company}
                      </h4>
                    </div>
                  </div>

                  <motion.a
                    whileHover={{ x: 5 }}
                    href={active.website}
                    target="_blank"
                    className="shrink-0 inline-flex items-center gap-1.5 text-xs text-[#c084fc] transition hover:text-white"
                  >
                    Visit
                    <ArrowUpRight size={12} />
                  </motion.a>
                </motion.div>
              </motion.div>

              {/* RIGHT */}
              <div className={`flex flex-col justify-between p-8 sm:p-12 lg:p-16 ${idGrotesk.className}`}>
                {/* Quote */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8 text-7xl leading-none text-white/10"
                  >
                    “
                  </motion.div>

                  <LineRevealOnScroll
                    text={active.quote}
                    lineLength={100}
                    className="max-w-4xl text-xl font-semibold leading-relaxed tracking-[-0.02em] text-white/90 sm:text-xl lg:text-2xl"
                  />
                </motion.div>

                {/* Stats */}
                <div className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {active.stats.map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{
                        opacity: 0,
                        y: 40,
                        scale: 0.95,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      transition={{
                        delay: 0.12 + idx * 0.08,
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{
                        y: -6,
                      }}
                      className="group relative overflow-hidden rounded-3xl"
                    >
                      {/* subtle top glow */}
                      {/* <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" /> */}

                      {/* content */}
                      <div className="relative flex h-full flex-col justify-between p-7">
                        {/* top */}
                        <div className="flex items-start justify-between">
                          {/* icon */}
                          <motion.div
                            whileHover={{
                              rotate: 6,
                              y: -2,
                              scale: 1.04,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 260,
                              damping: 14,
                            }}
                            className="
                                     relative
                                    flex
                                    h-14
                                    w-14
                                    items-center
                                    justify-center

                                    border
                                    border-white/[0.06]

                                    bg-white/[0.02]
                                    backdrop-blur-xl

                                    text-primary

                                    shadow-[0_8px_30px_rgba(0,0,0,0.18)]
                                  "
                            style={{
                              clipPath:
                                "polygon(0 14px,14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%)",
                            }}
                          >
                            {stat.icon}
                          </motion.div>

                          {/* index */}
                          <span
                            className="
                                font-unbounded
                                text-xs
                                font-bold
                                tracking-[0.24em]
                                text-white/20
                              "
                          >
                            0{idx + 1}
                          </span>
                        </div>

                        {/* content */}
                        <div className="mt-12">
                          <motion.h4
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              delay: 0.2 + idx * 0.08,
                              duration: 0.5,
                            }}
                            className="
                                font-unbounded
                                text-2xl
                                leading-none
                                font-[850]
                                tracking-[-0.08em]
                                text-foreground
                              "
                          >
                            {stat.value}
                          </motion.h4>

                          <p
                            className="
                                  mt-4
                                  max-w-[85%]

                                  text-[11px]
                                  font-medium
                                  uppercase
                                  leading-relaxed
                                  tracking-[0.24em]

                                  text-muted-foreground

                                  transition-colors
                                  duration-300

                                  group-hover:text-foreground/80
                                "
                          >
                            {stat.label}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Progress */}
          <div className="flex items-center gap-4">
            <span className="text-xs uppercase tracking-[0.25em] text-neutral-600">
              Auto Progress
            </span>

            <div className="relative h-px w-40 overflow-hidden bg-white/10">
              <motion.div
                className="absolute left-0 top-0 h-full bg-[#9b5cff]"
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  duration: 0.1,
                  ease: "linear",
                }}
              />
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 ${currentSlide === index
                  ? "h-2 w-8 rounded-full bg-white"
                  : "h-2 w-2 rounded-full bg-white/20 hover:bg-white/40"
                  }`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}




