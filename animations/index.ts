"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
export function useFooterExpand() {
  const containerRef = useRef<HTMLDivElement>(null);
  const expandDivRef = useRef<HTMLDivElement>(null);
  const footerContentRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (
      !containerRef.current ||
      !expandDivRef.current ||
      !footerContentRef.current
    )
      return;

    let ctx: gsap.Context;

    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "+=100%", // Pin for exactly one viewport height
            scrub: 1, // Smooth interpolation
            invalidateOnRefresh: true, // Recalculates if window is resized
          },
        });

        // 2. Animate the Wrapper: Dome shape -> Full screen rectangle
        // 2. The 3D Wrapper Expansion
        tl.fromTo(
          expandDivRef.current,
          {
            width: "100vw", // Width is always 100%, but 3D makes top look narrow
            height: "100vh",
            transformPerspective: 1500, // Creates the 3D camera depth
            rotationX: 100,
            transformOrigin: "bottom center", // Locks the base so it stays full screen wide
            borderTopLeftRadius: "20vw", // Rounds the top corners
            borderTopRightRadius: "20vw",
            y: "30vh", // Pushes it down so it reveals smoothly
          },
          {
            rotationX: 0, // Stands up perfectly flat
            borderTopLeftRadius: "0px",
            borderTopRightRadius: "0px",
            y: "0vh", // Slides perfectly into place
            ease: "none",
          },
          0
        );

        // 3. Animate the Content: Slight slide up inside the expanding wrapper
        tl.fromTo(
          footerContentRef.current,
          {
            y: "15vh",
          },
          {
            y: "0vh",
            ease: "none",
          },
          0
        );

        ScrollTrigger.refresh();
      });
    }, 100);

    // 4. Watch for lazy-loaded elements shifting the layout
    const observer = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    observer.observe(document.body);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      if (ctx) ctx.revert();
    };
  }, []);

  return { containerRef, expandDivRef, footerContentRef };
}

export function usePinnedReveal() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".reveal-word");

      gsap.set(words, {
        opacity: 0.08,
        y: 80,
        filter: "blur(10px)",
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=220%",
            scrub: 1.2,
            pin: true,
          },
        })
        .to(words, {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          stagger: 0.22,
          ease: "power3.out",
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return {
    sectionRef,
  };
}

export function useHorizontalScroll() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || !trackRef.current) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray(".panel");

      gsap.to(trackRef.current, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => "+=" + containerRef.current!.offsetWidth,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return {
    containerRef,
    trackRef,
  };
}

export function useHeroPerspectiveCompression() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lettersWrapperRef = useRef<HTMLDivElement | null>(null);
  const studioRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !lettersWrapperRef.current || !studioRef.current)
      return;

    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray<HTMLElement>(".hero-letter");

      // 1. HARD RESET BASELINE
      gsap.set(lettersWrapperRef.current, { clearProps: "all" });

      // Reset all letters and pixels to default state
      letters.forEach((letter) => {
        gsap.set(letter.querySelector(".char-text"), { 
          opacity: 1, scale: 1, filter: "blur(0px)" 
        });
        gsap.set(letter.querySelectorAll(".pixel"), {
          x: 0, y: 0, z: 0, scale: 1, opacity: 0, filter: "blur(0px)"
        });
      });

      // MASTER TIMELINE
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2200", 
          scrub: 1,      
          pin: true,
          anticipatePin: 1,
        },
      });

      // =========================
      // 1. DEPTH COMPRESSION
      // =========================
      tl.to(
        lettersWrapperRef.current,
        {
          yPercent: -10, // Moves up slightly without shrinking
          rotateX: 25,   // Keeps a slight 3D tilt
          transformPerspective: 2000,
          transformOrigin: "center",
          ease: "power2.inOut", 
        },
        0
      );

      // =========================
      // 2. PIXEL DISINTEGRATION
      // =========================
      letters.forEach((letter, index) => {
        const textWrapper = letter.querySelector(".char-text");
        const pixels = letter.querySelectorAll(".pixel");
        
        const startTime = 0.1 + (index * 0.15); 

        // A. Smoothly crossfade text out WITHOUT shrinking
        tl.to(textWrapper, { 
          opacity: 0, 
          filter: "blur(4px)",
          duration: 0.3, 
          ease: "power2.inOut"
        }, startTime);

        // B. Burst the pixels
        tl.to(pixels, {
          keyframes: [
            { opacity: 1, duration: 0.2, ease: "power1.inOut" }, 
            {
              x: () => gsap.utils.random(-300, 300),
              y: () => gsap.utils.random(-300, 300),
              z: () => gsap.utils.random(-400, 400),
              scale: () => gsap.utils.random(0.1, 2),
              opacity: 0, 
              filter: "blur(12px)",
              duration: 1.5, 
            }
          ],
          stagger: {
            each: 0.015,
            from: "random" 
          },
          ease: "power2.inOut" 
        }, startTime);
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return {
    sectionRef,
    lettersWrapperRef,
    studioRef,
  };
}