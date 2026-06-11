"use client";

import { motion, useReducedMotion } from "framer-motion";
import { workflow } from "@/lib/data";

export default function WorkflowTimeline() {
  const reduce = useReducedMotion();

  return (
    <ol className="relative mx-auto max-w-4xl">
      {/* Spine */}
      <div
        className="absolute left-[22px] top-2 bottom-2 w-px bg-gradient-to-b from-gold-500/60 via-navy-200 to-navy-100 sm:left-1/2"
        aria-hidden
      />
      {workflow.map((item, i) => {
        const left = i % 2 === 0;
        return (
          <motion.li
            key={item.step}
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className={`relative mb-10 pl-16 last:mb-0 sm:w-1/2 sm:pl-0 ${
              left ? "sm:pr-14 sm:text-right" : "sm:ml-auto sm:pl-14"
            }`}
          >
            {/* Node */}
            <span
              className={`absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold-500 bg-navy-950 text-xs font-bold text-gold-400 shadow-glow sm:left-auto ${
                left ? "sm:-right-[22px]" : "sm:-left-[22px]"
              }`}
              aria-hidden
            >
              {item.step}
            </span>
            <div className="card-premium inline-block w-full p-6 text-left">
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gold-600">
                Phase {item.step}
              </p>
              <h3 className="mt-2 font-display text-lg text-navy-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.description}</p>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
