"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import BlogCard from "./blogs/BlogCard";
import LineRevealOnScroll from "../LineReveal";

export default function Blogs() {
  const blogs = [
    {
      id: 1,
      slug: { current: "building-modern-ui-systems" },
      title: "Building Modern UI Systems",
      miniDescription:
        "How to structure scalable and reusable UI components for large scale applications.",
      image: "/assets/arinova.png",
      publishedAt: "2026-05-01T10:30:00Z",
      author: {
        name: "Arinova Studio",
        image: "/assets/arinova.png",
      },
    },
    {
      id: 2,
      slug: { current: "framer-motion-tips" },
      title: "Framer Motion Tips & Tricks",
      miniDescription:
        "Advanced animations and micro-interactions that make your UI feel alive and premium.",
      image: "/assets/arinova.png",
      publishedAt: "2026-04-20T14:15:00Z",
      author: {
        name: "Design Team",
        image: "/assets/arinova.png",
      },
    },
    {
      id: 3,
      slug: { current: "nextjs-optimization-guide" },
      title: "Next.js Optimization Guide",
      miniDescription:
        "Improve performance, SEO, and loading speed using modern Next.js best practices.",
      image: "/assets/arinova.png",
      publishedAt: "2026-04-10T09:00:00Z",
      author: {
        name: "Dev Team",
        image: "/assets/arinova.png",
      },
    },
    {
      id: 4,
      slug: { current: "tailwind-design-patterns" },
      title: "Tailwind Design Patterns",
      miniDescription:
        "Reusable UI patterns and layout strategies for clean and consistent design systems.",
      image: "/assets/arinova.png",
      publishedAt: "2026-03-28T18:45:00Z",
      author: {
        name: "UI Guild",
        image: "/assets/arinova.png",
      },
    },
  ];

  return (
    <section className="text-white px-6 md:px-16 lg:px-24 py-20 min-h-screen relative 
    border-t
    border-white/10">
      {/* Header */}
      <div className="flex justify-between items-end mb-12">
        <motion.h2
          initial={{ x: -150, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            type: "spring",
            stiffness: 120,
          }}
          className="text-5xl sm:text-7xl lg:text-5xl font-unbounded font-bold tracking-tight"
        >
          <LineRevealOnScroll text={`BLOGS`}/>
        </motion.h2>

        <Link
          href="/blogs"
          className="text-primary font-space text-sm sm:text-xl font-semibold uppercase tracking-wide hover:text-[#c084fc] transition"
        >
          View All →
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogs.slice(0, 3).map((blog, idx) => (
          <Link
            key={blog.slug.current}
            href={`/blogs/${blog.slug.current}`}
            className="group hover:cursor-none!"
          >
            <BlogCard blog={blog} />
          </Link>
        ))}
      </div>
    </section>
  );
}