"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
}

/** Shared section shell: fade + rise + scale reveal as it enters the viewport. */
export default function SectionWrapper({
  id,
  className,
  children,
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.965 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="container-content"
      >
        {children}
      </motion.div>
    </section>
  );
}
