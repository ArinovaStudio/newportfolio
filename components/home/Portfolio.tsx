"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import CustomSwiper from "../Swiper";
import LineRevealOnScroll from "../LineReveal";

export default function Portfolio() {
  const router = useRouter();

  const [products] = useState([
    {
      _id: "1",
      slug: { current: "aurora-brand-system" },
      title: "Aurora Brand System",
      category: "Branding",
      miniDescription:
        "A modern identity system crafted for scalable digital presence.",
      mainImage: { url: "/assets/services/ai_1.png" },
    },
    {
      _id: "2",
      slug: { current: "nova-web-experience" },
      title: "Nova Web Experience",
      category: "Web Design",
      miniDescription:
        "A cinematic web experience built for high conversion impact.",
      mainImage: { url: "/assets/services/ai_2.png" },
    },
    {
      _id: "3",
      slug: { current: "pulse-mobile-ui" },
      title: "Pulse Mobile UI",
      category: "App Design",
      miniDescription:
        "A clean mobile interface designed for fast user interaction.",
      mainImage: { url: "/assets/services/ai_3.jpeg" },
    },
    {
      _id: "4",
      slug: { current: "zen-ai-dashboard" },
      title: "Zen AI Dashboard",
      category: "AI Product",
      miniDescription:
        "A smart dashboard interface for AI-powered analytics tools.",
      mainImage: { url: "/assets/services/ani_1.jpg" },
    },
    {
      _id: "5",
      slug: { current: "orbit-commerce-ui" },
      title: "Orbit Commerce UI",
      category: "E-commerce",
      miniDescription:
        "A sleek shopping experience optimized for modern brands.",
      mainImage: { url: "/assets/services/ani_2.jpg" },
    },
  ]);


  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.8,
      }}
      className="w-screen min-h-screen text-white px-6 md:px-16 py-20"
    >
      <motion.div
        initial={{
          opacity: 0,
          y: 60,
          filter: "blur(10px)",
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 1,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="mb-14"
      >
        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.15,
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-unbounded text-4xl sm:text-6xl md:text-7xl font-black leading-tight"
        >
          <LineRevealOnScroll text={`LATEST PORTFOLIO`}/>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-neutral-400 mt-6 max-w-2xl text-sm md:text-lg"
        >
          <LineRevealOnScroll lineLength={20} text={`Our creative spirit comes alive in the digital realm — blending design, motion, and storytelling into digital experiences.`}/>
        </motion.p>
      </motion.div>

      {/* SWIPER */}
      <CustomSwiper>
        {products.map((item, index) => {
          return (
            <motion.div
              key={item._id}
              className="min-w-[80vw] md:min-w-[55vw] lg:min-w-[45vw] h-[70vh] snap-center relative cursor-pointer group"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.5 }}
              onClick={() =>
                router.push(`/portfolio/${item.slug.current}`)
              }
            >

              {/* CARD */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden">

                {/* IMAGE */}
                <motion.div
                  className="absolute inset-0"
                  initial={{
                    scale: 1.2,
                  }}
                  whileInView={{
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  whileHover={{
                    scale: 1.05,
                  }}
                  transition={{
                    duration: 1.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Image
                    src={item.mainImage.url}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </motion.div>

                {/* OVERLAY */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.25 + index * 0.08,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute bottom-0 left-0 p-6 md:p-10"
                />

                {/* CONTENT */}
                <div className="absolute bottom-0 left-0 p-6 md:p-10">

                  <div className="inline-block px-4 py-1 bg-white text-black text-xs md:text-sm mb-4">
                    {item.category}
                  </div>

                  <h2 className="text-2xl md:text-5xl font-unbounded font-semibold mb-3 group-hover:tracking-wider transition-all">
                    {item.title}
                  </h2>

                  <p className="text-neutral-300 text-sm md:text-lg max-w-md">
                    {item.miniDescription}
                  </p>
                </div>
              </div>

            </motion.div>
          );
        })}
      </CustomSwiper>

    </motion.div>
  );
}