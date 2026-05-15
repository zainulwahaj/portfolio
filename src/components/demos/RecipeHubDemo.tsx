"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ChefHat } from "lucide-react";

const ingredients = ["chicken", "garlic", "yogurt", "rice", "garam masala"];
const filters = ["Halal", "High-protein"];

const steps = [
  "Marinate chicken in yogurt + garam masala (30 min).",
  "Sauté garlic until golden; add chicken, sear both sides.",
  "Simmer with stock, fold in cooked basmati. Rest 5 min.",
];

export function RecipeHubDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });

  return (
    <div ref={ref} className="grid h-full w-full grid-cols-[1fr_1.15fr] bg-[#100a0f]">
      {/* left: input */}
      <div className="border-r border-white/8 p-5">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
          Ingredients
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {ingredients.map((ing, i) => (
            <motion.span
              key={ing}
              initial={{ opacity: 0, y: -8, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.2 + i * 0.18, type: "spring", stiffness: 280 }}
              className="rounded-full border border-rose-400/20 bg-rose-500/10 px-2.5 py-1 font-mono text-[10.5px] text-rose-200"
            >
              {ing}
            </motion.span>
          ))}
        </div>

        <div className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-mute">
          Filters
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {filters.map((f, i) => (
            <motion.span
              key={f}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.4 + i * 0.2 }}
              className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10.5px] text-emerald-200"
            >
              {f}
            </motion.span>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.9 }}
          className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/12 bg-gradient-to-r from-rose-500/20 to-violet-500/20 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper"
        >
          <Sparkles size={11} />
          Generate · GPT-4o-mini
        </motion.button>
      </div>

      {/* right: recipe card */}
      <div className="relative p-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent"
        >
          <div className="flex items-center justify-between border-b border-white/8 px-3 py-2">
            <div className="flex items-center gap-2">
              <ChefHat size={13} className="text-rose-300" />
              <span className="font-mono text-[11px] text-paper">
                Yogurt-Marinated Chicken Pulao
              </span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute">
              45 MIN · 4 servings
            </span>
          </div>
          <ol className="space-y-2 p-3">
            {steps.map((s, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 2.8 + i * 0.35 }}
                className="grid grid-cols-[18px_1fr] gap-2 text-[11.5px] leading-snug text-paper-dim"
              >
                <span className="font-mono text-[10px] text-rose-300">0{i + 1}</span>
                <span>{s}</span>
              </motion.li>
            ))}
          </ol>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 4.2 }}
          className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-paper-mute"
        >
          <span>★★★★★ · 4.9</span>
          <span>Tokens · 412</span>
        </motion.div>
      </div>
    </div>
  );
}
