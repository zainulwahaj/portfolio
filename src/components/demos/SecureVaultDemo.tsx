"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, FileLock2, Share2, Check } from "lucide-react";

const steps = [
  { label: "Reading file · contract.pdf", icon: FileLock2 },
  { label: "Deriving KEK · PBKDF2 100K rounds", icon: Lock },
  { label: "Encrypting · XChaCha20-Poly1305", icon: Lock },
  { label: "Wrapping FileKey · X25519 ECDH", icon: Share2 },
  { label: "Share link generated", icon: Check },
];

export function SecureVaultDemo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });

  return (
    <div ref={ref} className="relative h-full w-full bg-[#0b0a14] p-5 md:p-7">
      <div className="absolute inset-0 bg-grid-fine opacity-50" />
      <div className="relative grid h-full grid-rows-[auto_1fr_auto] gap-3">
        {/* file dropzone */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between rounded-lg border border-violet-400/20 bg-violet-500/5 px-3.5 py-2.5"
        >
          <div className="flex items-center gap-2.5 font-mono text-[11px]">
            <FileLock2 size={14} className="text-violet-300" />
            <span className="text-paper">contract.pdf</span>
            <span className="text-paper-mute">· 2.4 MB</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
            CLIENT-SIDE
          </span>
        </motion.div>

        {/* pipeline */}
        <div className="space-y-2">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.4 + i * 0.55,
                }}
                className="flex items-center gap-3 rounded-md border border-white/8 bg-white/[0.02] px-3 py-2 font-mono text-[11.5px]"
              >
                <motion.div
                  initial={{ scale: 0.6 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.55, type: "spring", stiffness: 200 }}
                  className="grid h-6 w-6 place-items-center rounded-md bg-violet-500/15 text-violet-300"
                >
                  <Icon size={12} />
                </motion.div>
                <span className="text-paper-dim">{s.label}</span>

                {/* progress bar inside row 3 (encrypt) */}
                {i === 2 ? (
                  <div className="ml-auto h-1 w-20 overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: "100%" } : {}}
                      transition={{ delay: 0.4 + i * 0.55, duration: 0.5 }}
                      className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                    />
                  </div>
                ) : (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.7 + i * 0.55 }}
                    className="ml-auto text-emerald-300"
                  >
                    <Check size={12} />
                  </motion.span>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* share link */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 3.4, duration: 0.5 }}
          className="flex items-center gap-3 rounded-lg border border-emerald-400/20 bg-emerald-500/5 px-3 py-2.5"
        >
          <Share2 size={13} className="text-emerald-300" />
          <code className="flex-1 truncate font-mono text-[11px] text-paper-dim">
            vault.zain.dev/s/<span className="text-paper">9f3b...0c2a</span>
          </code>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
            COPIED
          </span>
        </motion.div>
      </div>

      {/* "server is blind" badge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 3.7, duration: 0.6 }}
        className="absolute right-4 top-4 hidden items-center gap-1.5 rounded-full border border-white/10 bg-ink/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-paper-dim backdrop-blur md:flex"
      >
        <span className="relative inline-flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        ZERO-KNOWLEDGE
      </motion.div>
    </div>
  );
}
