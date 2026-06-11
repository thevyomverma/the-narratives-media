"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Receipt,
  LineChart,
  PieChart,
  Heart,
  Globe2,
} from "lucide-react";
import Counter from "@/components/Counter";

const modules = [
  { icon: LayoutDashboard, label: "Campaign Tracker" },
  { icon: Users, label: "Influencer Database" },
  { icon: ClipboardList, label: "Deliverables Manager" },
  { icon: Receipt, label: "Billing Management" },
  { icon: LineChart, label: "Performance Analytics" },
  { icon: PieChart, label: "ROI Dashboard" },
  { icon: Heart, label: "Engagement Metrics" },
  { icon: Globe2, label: "Reach Tracking" },
];

const bars = [42, 68, 55, 80, 64, 92, 74, 100, 86, 95];

export default function DashboardPreview() {
  const reduce = useReducedMotion();

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Module list */}
      <div className="grid grid-cols-2 gap-3 lg:col-span-4">
        {modules.map(({ icon: Icon, label }, i) => (
          <motion.div
            key={label}
            initial={reduce ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            className="glass-card flex items-center gap-3 px-4 py-3.5 transition-colors duration-300 hover:border-gold-400/40"
          >
            <Icon className="h-4 w-4 shrink-0 text-gold-400" aria-hidden />
            <span className="text-xs font-medium text-white/85">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* Mock dashboard */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="lg:col-span-8"
      >
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-900/80 shadow-premium backdrop-blur">
          {/* Window bar */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <p className="text-[11px] font-medium uppercase tracking-widest text-white/50">
              Narratives Campaign OS
            </p>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
              LIVE
            </span>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-3">
            {[
              { label: "Total Reach", value: 248, suffix: "M", trend: "+18.2%" },
              { label: "Engagement", value: 14, suffix: ".6M", trend: "+9.4%" },
              { label: "Active Creators", value: 312, suffix: "", trend: "+26" },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
                  {kpi.label}
                </p>
                <p className="mt-2 text-2xl font-bold text-white">
                  <Counter value={kpi.value} suffix={kpi.suffix} />
                </p>
                <p className="mt-1 text-[11px] font-semibold text-emerald-400">{kpi.trend} this month</p>
              </div>
            ))}
          </div>

          {/* Chart */}
          <div className="px-5 pb-5">
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
                  Campaign Reach — Last 10 Weeks
                </p>
                <p className="text-[10px] text-gold-400">All Platforms</p>
              </div>
              <div className="flex h-32 items-end gap-2 sm:gap-3">
                {bars.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={reduce ? false : { height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.7, ease: "easeOut" }}
                    className={`flex-1 rounded-t-md ${
                      i === bars.length - 1
                        ? "bg-gradient-to-t from-gold-600 to-gold-300"
                        : "bg-gradient-to-t from-navy-500/60 to-navy-300/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
