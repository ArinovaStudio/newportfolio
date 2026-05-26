"use client";

import React from "react";
import { motion } from "framer-motion";
import { useCursor } from "@/elements/CursorContext";
/* =========================
   MOCK PRODUCTS
========================= */

const mockProducts = [
  {
    id: 1,
    title: "Arinova UI Kit",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200",
  },
  {
    id: 2,
    title: "Nova Dashboard",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200",
  },
  {
    id: 3,
    title: "Pulse Commerce",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200",
  },
];

/* =========================
   COMPONENT
========================= */

function Products() {
  const { setCursor } = useCursor();

  return (
    <motion.div 
    initial={{opacity: 0}}
    whileInView={{opacity: 1}}
    viewport={{once: false}}
    transition={{delay: 0.8, duration: 1.2}}
    className="flex sm:justify-start sm:items-center gap-4 w-full h-1/6 mt-1 flex-wrap sm:px-16 px-8">
        {
            mockProducts.slice(0, 3).map((items, idx) => (
        <div 
        key={idx}
        onMouseEnter={() => setCursor("label", items.title)}
        onMouseLeave={() => setCursor("default")}
        className="w-24 h-full">
            <img
            src={items.image}
            alt='image'
            className='w-full object-cover h-full'
            />
        </div>
            ))
        }

    </motion.div>
  );
}

export default Products;