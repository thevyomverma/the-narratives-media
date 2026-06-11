"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Instagram,
  Twitter,
  Youtube,
  Facebook,
  Linkedin,
  TrendingUp,
  Users,
  Radio,
} from "lucide-react";

const nodes = [
  { cx: 200, cy: 110, r: 7 },
  { cx: 90, cy: 200, r: 5 },
  { cx: 310, cy: 80, r: 5 },
  { cx: 360, cy: 220, r: 6 },
  { cx: 140, cy: 320, r: 6 },
  { cx: 300, cy: 330, r: 5 },
  { cx: 60, cy: 90, r: 4 },
  { cx: 400, cy: 130, r: 4 },
  { cx: 230, cy: 400, r: 5 },
  { cx: 410, cy: 350, r: 4 },
];

const center = { cx: 235, cy: 225 };

export default function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[560px]" aria-hidden>
      {/* Network graph */}
      <svg viewBox="0 0 470 460" className="w-full" role="img" aria-label="Digital influence network visualization">
        <defs>
          <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C9A227" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
          </radialGradient>
        </defs>

        {nodes.map((n, i) => (
          <g key={i}>
            <motion.line
              x1={center.cx}
              y1={center.cy}
              x2={n.cx}
              y2={n.cy}
              stroke="rgba(201,162,39,0.35)"
              strokeWidth="1"
              initial={reduce ? undefined : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.12 }}
            />
            {!reduce && (
              <motion.circle
                r="2.5"
                fill="#E8CD7E"
                initial={{ cx: center.cx, cy: center.cy, opacity: 0 }}
                animate={{ cx: [center.cx, n.cx], cy: [center.cy, n.cy], opacity: [0, 1, 0] }}
                transition={{
                  duration: 2.4,
                  delay: 1 + i * 0.5,
                  repeat: Infinity,
                  repeatDelay: nodes.length * 0.5 - 2.4 + 2,
                  ease: "easeInOut",
                }}
              />
            )}
            <motion.circle
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill="#0D1B34"
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.5"
              initial={reduce ? undefined : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
            />
          </g>
        ))}

        <circle cx={center.cx} cy={center.cy} r="64" fill="url(#centerGlow)" />
        <motion.circle
          cx={center.cx}
          cy={center.cy}
          r="26"
          fill="#0A1428"
          stroke="#C9A227"
          strokeWidth="2"
          initial={reduce ? undefined : { scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.7, type: "spring" }}
        />
        <text
          x={center.cx}
          y={center.cy + 7}
          textAnchor="middle"
          fill="#E8CD7E"
          fontSize="20"
          fontWeight="700"
          fontFamily="serif"
        >
          N
        </text>
        {!reduce && (
          <>
            <motion.circle
              cx={center.cx}
              cy={center.cy}
              r="26"
              fill="none"
              stroke="#C9A227"
              strokeWidth="1.5"
              animate={{ r: [26, 58], opacity: [0.7, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
            />
            <motion.circle
              cx={center.cx}
              cy={center.cy}
              r="26"
              fill="none"
              stroke="#C9A227"
              strokeWidth="1"
              animate={{ r: [26, 58], opacity: [0.5, 0] }}
              transition={{ duration: 2.6, delay: 1.3, repeat: Infinity, ease: "easeOut" }}
            />
          </>
        )}
      </svg>

      {/* Floating platform chips */}
      <div className="absolute -left-2 top-8 animate-float">
        <Chip icon={<Instagram className="h-4 w-4" />} label="Instagram" />
      </div>
      <div className="absolute -right-2 top-20 animate-float-delay">
        <Chip icon={<Youtube className="h-4 w-4" />} label="YouTube" />
      </div>
      <div className="absolute -left-4 bottom-24 animate-float-delay">
        <Chip icon={<Twitter className="h-4 w-4" />} label="X" />
      </div>
      <div className="absolute -right-4 bottom-36 animate-float">
        <Chip icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" />
      </div>
      <div className="absolute bottom-2 left-1/4 hidden animate-float sm:block">
        <Chip icon={<Facebook className="h-4 w-4" />} label="Facebook" />
      </div>

      {/* Floating metric cards */}
      <motion.div
        initial={reduce ? false : { opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="glass-card absolute left-0 top-1/2 hidden -translate-y-1/2 px-4 py-3 sm:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-500/20 text-gold-400">
            <TrendingUp className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-white">500M+</p>
            <p className="text-[10px] uppercase tracking-wider text-white/60">Reach Generated</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="glass-card absolute right-0 top-[30%] hidden px-4 py-3 sm:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-500/20 text-gold-400">
            <Users className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-bold text-white">1000+</p>
            <p className="text-[10px] uppercase tracking-wider text-white/60">Creators Connected</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="glass-card absolute bottom-6 right-6 hidden px-4 py-3 md:block"
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
            <Radio className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 motion-safe:animate-ping" />
          </span>
          <div>
            <p className="text-sm font-bold text-white">Live</p>
            <p className="text-[10px] uppercase tracking-wider text-white/60">Campaign Monitoring</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function Chip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="glass-card flex items-center gap-2 px-3 py-2 text-xs font-medium text-white/90">
      <span className="text-gold-400">{icon}</span>
      {label}
    </span>
  );
}
