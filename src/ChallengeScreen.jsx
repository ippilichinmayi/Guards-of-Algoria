import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TIME } from "./data.js";

const parchment = {
  background: "linear-gradient(180deg,#f4e1b3,#efd69c 55%,#f2dca8)",
  boxShadow: "0 0 1.6cqw 1cqw #f1d9a4",
};

const STATS = [
  { label: "Starting gold", value: "100 Gold Coins", icon: "coins" },
  { label: "Building slots", value: "5 Plots", icon: "plot" },
  { label: "Time limit", value: `${TIME} Seconds`, icon: "timer" },
];

function Icon({ kind }) {
  if (kind === "coins")
    return (
      <motion.div className="text-[4.6cqw] leading-none drop-shadow"
        animate={{ y: [0, -0.5, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}>🪙</motion.div>
    );
  if (kind === "plot")
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="h-[4.6cqw] w-[5cqw] drop-shadow">
        <path d="M7 56V27h8V17h10v10h5V8h14v19h5V17h10v10h8v29H7Z" fill="#d9a441" stroke="#74411f" strokeWidth="3" strokeLinejoin="round" />
        <path d="M27 56V43a5 5 0 0 1 10 0v13M15 33h5v7h-5zm29 0h5v7h-5zM33 18h4v6h-4z" fill="#5a1414" />
        <path d="M4 57h56" stroke="#74411f" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  return (
    <motion.div className="text-[4.4cqw] leading-none drop-shadow"
      animate={{ rotate: [0, 0, 180, 180, 360] }}
      transition={{ duration: 8, repeat: Infinity, times: [0, 0.4, 0.5, 0.9, 1], ease: "easeInOut" }}>⏳</motion.div>
  );
}

export default function ChallengeScreen({ onBack, onStart }) {
  const [phase, setPhase] = useState("brief"); // brief | count | go
  const [n, setN] = useState(3);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onBack();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  useEffect(() => {
    if (phase !== "count") return;
    if (n === 0) { const g = setTimeout(onStart, 500); return () => clearTimeout(g); }
    const t = setTimeout(() => setN((v) => v - 1), 900);
    return () => clearTimeout(t);
  }, [phase, n, onStart]);

  const start = () => { setN(3); setPhase("count"); };

  return (
    <motion.div className="absolute inset-0 z-30 overflow-hidden bg-oak-900"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      <div className="stage select-none">
        <motion.img src={`${import.meta.env.BASE_URL}challenge-bg.png`} alt="" draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: "easeOut" }} />

        {/* Intro text */}
        <motion.div className="absolute flex flex-col items-center justify-center text-center"
          style={{ left: "19.5%", top: "26.5%", width: "61%", height: "25.5%", ...parchment }}
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}>
          <p className="font-display text-[2.2cqw] font-semibold leading-[1.28] text-[#5b1616]">
            The kingdom has 100 gold coins and only 5 available building plots. Choose your buildings
            carefully. Your objective is to maximize prosperity without exceeding your resources.
          </p>
          <svg viewBox="0 0 300 16" className="mt-[1.3cqw] w-[36cqw]">
            <line x1="0" y1="8" x2="125" y2="8" stroke="#7a4a1a" strokeWidth="1" />
            <line x1="175" y1="8" x2="300" y2="8" stroke="#7a4a1a" strokeWidth="1" />
            <path d="M150 1l7 7-7 7-7-7z" fill="#7a4a1a" />
          </svg>
        </motion.div>

        {/* Stat cards */}
        <div className="absolute grid grid-cols-3 items-center gap-[1cqw] px-[0.8cqw]"
          style={{ left: "12.5%", top: "53%", width: "74.7%", height: "18%", ...parchment }}>
          {STATS.map((s, i) => (
            <motion.div key={s.label}
              className="flex h-[9.4cqw] items-center rounded-[0.8cqw] border-[0.2cqw] border-gold-500 bg-parchment-100/60 px-[0.8cqw] shadow-[inset_0_0_0_0.25cqw_rgba(217,164,65,.35)]"
              initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.15, type: "spring", stiffness: 140, damping: 16 }}
              whileHover={{ y: -4 }}>
              <div className="flex w-[5.2cqw] shrink-0 justify-center"><Icon kind={s.icon} /></div>
              <div className="mx-[0.65cqw] h-[6cqw] w-px shrink-0 bg-gold-700/50" />
              <div className="flex min-w-0 flex-1 flex-col items-center gap-[0.7cqw]">
                <span className="whitespace-nowrap font-display text-[1.25cqw] font-bold uppercase tracking-wide text-[#4a2312]">{s.label}</span>
                <span className="whitespace-nowrap rounded-[0.8cqw] border border-gold-500 bg-[#5a1414] px-[0.6cqw] py-[0.45cqw] font-display text-[1.4cqw] font-semibold text-parchment-100 shadow-inner">
                  {s.value}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Start button */}
        <div className="absolute flex items-center justify-center"
          style={{ left: "24.5%", top: "73%", width: "50.5%", height: "15%", ...parchment }}>
          <motion.button onClick={start}
            className="relative w-[43cqw] py-[1.5cqw] font-display text-[2.7cqw] font-bold uppercase tracking-wide text-parchment-100
                       border-[0.3cqw] border-gold-500 bg-gradient-to-b from-green-600 via-green-800 to-green-900
                       focus:outline-none focus-visible:ring-[0.3cqw] focus-visible:ring-white"
            style={{ clipPath: "polygon(4% 0,96% 0,100% 50%,96% 100%,4% 100%,0 50%)", textShadow: "0 0.2cqw 0.3cqw rgba(0,0,0,.7)" }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1, filter: ["brightness(1)", "brightness(1.25)", "brightness(1)"] }}
            transition={{ opacity: { delay: 1.5 }, scale: { delay: 1.5, type: "spring" },
              filter: { delay: 2.2, duration: 2.2, repeat: Infinity } }}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
            Start the challenge
          </motion.button>
        </div>

        <motion.button onClick={onBack}
          className="absolute left-[1.8%] top-[2.5%] rounded-[0.6cqw] border-[0.15cqw] border-gold-500 bg-oak-800/90 px-[1.2cqw] py-[0.6cqw]
                     font-display text-[1.2cqw] text-gold-300 hover:bg-oak-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} whileHover={{ scale: 1.05 }}>
          ← Back
        </motion.button>
      </div>

      {/* Countdown / placeholder */}
      <AnimatePresence>
        {phase !== "brief" && (
          <motion.div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-oak-900/90 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {phase === "count" ? (
              <AnimatePresence mode="wait">
                <motion.span key={n} className="font-display text-9xl font-bold text-gold-300"
                  initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.45 }}>
                  {n || "Go!"}
                </motion.span>
              </AnimatePresence>
            ) : (
              <motion.div className="text-center" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <h2 className="font-display text-4xl font-bold text-gold-300">The challenge begins</h2>
                <p className="mt-3 font-display text-parchment-100/80">Build your game screen here.</p>
                <button onClick={() => setPhase("brief")}
                  className="mt-6 rounded-lg border border-gold-500 bg-oak-700 px-6 py-2 font-display text-gold-300 hover:bg-oak-800">
                  Back to briefing
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
