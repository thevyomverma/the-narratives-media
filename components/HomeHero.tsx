"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";

export default function HomeHero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 120]);

  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-32 sm:pt-40 lg:pb-28">
      {/* Parallax backdrop */}
      <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-hero-grid [background-size:28px_28px]" />
        <div className="absolute -left-40 top-10 h-[480px] w-[480px] rounded-full bg-navy-500/25 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-gold-500/10 blur-3xl" />
      </motion.div>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-8">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-gold-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
            Strategic Communications &amp; Narrative Intelligence
          </motion.p>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 font-display text-4xl leading-[1.12] text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Building Narratives That{" "}
            <span className="relative whitespace-nowrap text-gold-400">
              Shape Public Opinion
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden
              >
                <motion.path
                  d="M2 9C75 3 225 3 298 9"
                  stroke="#C9A227"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduce ? undefined : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Strategic influencer marketing, public communication, digital media
            and audience engagement solutions for Governments, Institutions and
            Brands.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Link href="/contact" className="btn-primary">
              Schedule Consultation
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="/case-studies" className="btn-secondary">
              View Our Work
            </Link>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 text-xs font-medium uppercase tracking-[0.2em] text-white/40"
          >
            Trusted by Governments · Institutions · Enterprises · Brands
          </motion.p>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
