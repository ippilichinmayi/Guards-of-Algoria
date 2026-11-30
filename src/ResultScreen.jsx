import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import Ico from "./Ico.jsx";
import { BUDGET, byId, optimal, totals } from "./data.js";

const rate = (e) => (e >= 1 ? ["Master Strategist", 3] : e >= 0.85 ? ["Wise Steward", 2] : e >= 0.6 ? ["Apprentice Builder", 1] : ["Needs a Better Plan", 0]);

export default function ResultScreen({ result, onRetry, onMenu }) {
  const { ids, reason } = result;
  const t = totals(ids);
  const opt = optimal();
  const eff = opt.score ? t.score / opt.score : 0;
  const [title, stars] = rate(eff);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const c = animate(0, t.score, { duration: 1.6, delay: 0.5, onUpdate: (v) => setShown(Math.round(v)) });
    return () => c.stop();
  }, [t.score]);

  const List = ({ arr }) => arr.length ? (
    <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 align-middle">
      {arr.map((id) => <span key={id} className="inline-flex items-center gap-1"><Ico src={byId[id].img} className="h-9 w-11" />{byId[id].name}</span>)}
    </span>) : "No buildings";

  return (
    <motion.div className="absolute inset-0 z-30 overflow-y-auto bg-oak-900" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
      <img src={`${import.meta.env.BASE_URL}game-bg.png`} alt="" className="fixed inset-0 h-full w-full scale-110 object-cover blur-md" />
      <div className="fixed inset-0 bg-black/55" />
      <div className="relative flex min-h-full items-center justify-center p-4">
        <motion.div className="w-full max-w-3xl rounded-2xl border-4 border-gold-500 bg-gradient-to-b from-parchment-100 to-parchment-300 p-6 font-display text-oak-900 shadow-2xl sm:p-8"
          initial={{ y: 60, scale: 0.9, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.2 }}>
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-red-900">
            {reason === "time" ? "⏳ Time is up!" : "🏰 Kingdom finished"}
          </p>
          <h1 className="mt-1 text-center text-3xl font-bold sm:text-4xl">Kingdom Evaluation</h1>

          <div className="mt-4 flex justify-center gap-2 text-4xl">
            {[0, 1, 2].map((i) => (
              <motion.span key={i} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 1.2 + i * 0.25, type: "spring" }}
                className={i < stars ? "" : "opacity-25 grayscale"}>⭐</motion.span>
            ))}
          </div>
          <p className="mt-1 text-center text-xl font-semibold text-red-900">{title}</p>

          <div className="mt-5 grid items-center gap-4 sm:grid-cols-[auto_1fr]">
            <div className="rounded-xl border-2 border-gold-500 bg-[#5a1414] px-8 py-4 text-center text-parchment-100">
              <div className="text-xs uppercase tracking-widest">Prosperity</div>
              <div className="text-5xl font-bold text-gold-300">{shown}</div>
              <div className="text-xs">best possible: {opt.score}</div>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-sm font-semibold"><span>Efficiency</span><span>{Math.round(eff * 100)}%</span></div>
              <div className="h-4 overflow-hidden rounded-full border border-gold-700 bg-oak-800/20">
                <motion.div className="h-full bg-gradient-to-r from-green-600 to-green-400" initial={{ width: 0 }} animate={{ width: `${eff * 100}%` }} transition={{ duration: 1.6, delay: 0.5 }} />
              </div>
              <p className="mt-2 text-sm">Gold spent: <b>{t.spent}</b> / {BUDGET} · Buildings: <b>{ids.length}</b> / 5</p>
            </div>
          </div>

          <div className="mt-5 space-y-2 rounded-xl border border-gold-700/40 bg-parchment-100/60 p-4 text-sm">
            <p><b>Your kingdom:</b> <List arr={ids} /></p>
            <p><b>Optimal kingdom:</b> <List arr={opt.ids} /> <span className="opacity-70">({opt.spent} gold, score {opt.score})</span></p>
            <p className="opacity-80">
              {eff >= 1 ? "You found the optimal knapsack. Every gold coin worked for you."
                : "Optimal play maximises total value under the gold limit, which is the 0/1 knapsack problem. Try comparing combinations, not just single buildings."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onRetry}
              className="rounded-lg border-2 border-gold-500 bg-gradient-to-b from-green-600 to-green-900 px-6 py-2 font-bold text-parchment-100">Play Again</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onMenu}
              className="rounded-lg border-2 border-gold-500 bg-oak-800 px-6 py-2 font-bold text-gold-300">Main Menu</motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
