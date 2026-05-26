"use client";

import {
  ArrowUpRight,
  Calendar,
  Clock3,
  Sparkles,
} from "lucide-react";
import { dmSerifDisplay } from "@/fonts";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function BlogCard({
  blog,
  index,
}: {
  blog: any;
  index?: number;
}) {
  const router = useRouter();

  const num = String((index ?? 0) + 1).padStart(2, "0");

  // magnetic hover
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 120,
    damping: 18,
  });

  const springY = useSpring(mouseY, {
    stiffness: 120,
    damping: 18,
  });

  const rotateX = useTransform(springY, [-50, 50], [10, -10]);
  const rotateY = useTransform(springX, [-50, 50], [-10, 10]);

  const handleMouseMove = (e: any) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    mouseX.set(x - centerX);
    mouseY.set(y - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      key={blog.id}
      initial={{
        opacity: 0,
        y: 100,
        scale: 0.92,
        filter: "blur(10px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 1.1,
        delay: (index ?? 0) * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      viewport={{ once: true, margin: "-10%" }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1400,
      }}
      whileHover={{
        y: -14,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-sm border border-border/60 bg-card/[0.45] shadow-[0_10px_60px_rgba(0,0,0,0.25)] backdrop-blur-2xl"
      onClick={() => router.push(`/blogs/${blog.slug.current}`)}
    >
      {/* ambient glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: useTransform(
            springX,
            [-120, 120],
            [
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent 45%)",
              "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08), transparent 45%)",
            ]
          ),
        }}
      />

      {/* mesh glow */}
      <div className="pointer-events-none absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-700 group-hover:opacity-100">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-60 w-60 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      {/* animated border */}
      <div className="absolute inset-0 rounded-sm border border-white/[0.04]" />

      {/* moving gradient border */}
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(130deg, transparent, rgba(255,255,255,0.08), transparent)",
          backgroundSize: "300% 300%",
          padding: "1px",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* shine */}
      <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
        <motion.div
          initial={{ x: "-150%", rotate: 18 }}
          whileHover={{
            x: "260%",
          }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute top-0 h-full w-[40%] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />
      </div>


      {/* IMAGE */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.div
          whileHover={{
            scale: 1.08,
          }}
          transition={{
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-full w-full"
        >
          <Image
            src={blog.image}
            alt={blog.title}
            width={1400}
            height={900}
            className="h-full w-full object-cover brightness-[0.95]"
          />
        </motion.div>

        {/* cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.55))]" />

        {/* grain */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-soft-light" />

        {/* index */}
        <motion.div
          whileHover={{
            scale: 1.08,
            y: -2,
          }}
          className="absolute bottom-3 left-4"
        >
          <motion.span
            animate={{
              opacity: [0.4, 0.65, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="font-unbounded text-7xl font-black tracking-[-0.07em] text-white/[0.07] transition-colors duration-500 group-hover:text-primary/20"
          >
            {num}
          </motion.span>
        </motion.div>

        {/* category */}
        {blog.category && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-xl"
          >
            <motion.div
              animate={{
                rotate: [0, 12, -12, 0],
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <Sparkles size={12} className="text-primary" />
            </motion.div>

            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-foreground/70">
              {blog.category}
            </span>
          </motion.div>
        )}

        {/* read time */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 backdrop-blur-xl"
        >
          <Clock3 size={12} className="text-primary" />

          <span className="text-[10px] uppercase tracking-[0.18em] text-foreground/70">
            5 min read
          </span>
        </motion.div>
      </div>

      {/* CONTENT */}
      <div className={`relative flex flex-1 flex-col px-6 pb-6 pt-5 ${dmSerifDisplay.className} italic`}>
        {/* author */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className={` mb-5 flex items-center justify-between`}
        >
          <div className="flex items-center gap-3">
            {/* avatar */}
            <motion.div
              whileHover={{
                scale: 1.08,
              }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-full bg-primary/30 blur-md" />

              <div className="relative h-10 w-10 overflow-hidden rounded-full border border-primary/20 bg-primary/10">
                {blog.author.image ? (
                  <Image
                    src={blog.author.image}
                    alt={blog.author.name}
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center text-xs font-bold text-primary">
                    {blog.author.name.charAt(0)}
                  </div>
                )}
              </div>
            </motion.div>

            <div>
              <p className="text-sm font-medium text-foreground/90">
                {blog.author.name}
              </p>

              <div className="mt-1 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                <Calendar size={11} />

                {blog.publishedAt?.split("T")[0]}
              </div>
            </div>
          </div>

          {/* floating button */}
          <motion.div
            whileHover={{
              rotate: 45,
              scale: 1.08,
            }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 12,
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 bg-background/60 backdrop-blur-xl"
          >
            <ArrowUpRight
              size={16}
              className="text-muted-foreground transition-colors duration-300 group-hover:text-primary"
            />
          </motion.div>
        </motion.div>

        {/* title */}
        <motion.h3
          initial={{
            opacity: 0,
            y: 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="max-w-[95%] font-unbounded text-2xl font-bold leading-[1.15] tracking-[1] text-foreground transition-colors duration-300 group-hover:text-primary"
        >
          {blog.title}
        </motion.h3>

        {/* description */}
        <motion.p
          initial={{
            opacity: 0,
            y: 16,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.28,
          }}
          className="mt-4 flex-1 text-sm leading-relaxed tracking-[1] text-muted-foreground transition-colors duration-300 group-hover:text-foreground/70"
        >
          {blog.miniDescription}
        </motion.p>

        {/* divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{
            duration: 1,
            delay: 0.35,
          }}
          className="my-6 h-px origin-left bg-gradient-to-r from-transparent via-border to-transparent"
        />

        {/* bottom */}
        <div className="flex items-center justify-between gap-4">
          {/* tags */}
          <div className="flex flex-wrap gap-2">
            {blog.tags?.slice(0, 2).map((tag: string, i: number) => (
              <motion.span
                key={tag}
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.45 + i * 0.08,
                }}
                whileHover={{
                  y: -3,
                  scale: 1.04,
                }}
                className="rounded-full border border-border/70 bg-secondary/40 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-secondary-foreground/70 transition-all duration-300 hover:border-primary/20 hover:bg-primary/10 hover:text-primary"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{
              x: 4,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className="group/button relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-border/70 bg-background/60 px-4 py-2 text-xs uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-xl transition-all duration-300 hover:border-primary/30 hover:text-primary"
          >
            <motion.div
              initial={{ x: "-100%" }}
              whileHover={{ x: "100%" }}
              transition={{
                duration: 0.8,
              }}
              className="absolute inset-0 w-1/2 skew-x-12 bg-white/10 blur-xl"
            />

            <span className="relative z-10">Read More</span>

            <ArrowUpRight
              size={13}
              className="relative z-10 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
            />

            <div className="absolute inset-0 translate-y-full bg-primary/10 transition-transform duration-500 group-hover/button:translate-y-0" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}