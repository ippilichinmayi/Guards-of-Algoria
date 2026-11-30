import { motion } from "framer-motion";
import Ico from "./Ico.jsx";
import { BUILDINGS, BUDGET, MAX_PLOTS, valueOf } from "./data.js";

export default function InfoModal({ kind, onClose }) {
  const insight = kind === "insight";
  return (
    <motion.div className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, scale: 0.92, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border-2 border-gold-500 bg-gradient-to-b from-parchment-100 to-parchment-300 p-6 font-display text-oak-900 shadow-2xl">
        <h2 className="mb-3 text-center text-2xl font-bold">{insight ? "Knapsack Insight" : "How to Play"}</h2>
        {insight ? (
          <div className="space-y-3 text-sm leading-relaxed">
            <p>This is the <b>0/1 Knapsack problem</b>. Your treasury is the knapsack (capacity <b>{BUDGET} gold</b>), each building is an item
              whose <b>weight is its cost</b> and whose <b>value is the prosperity</b> it adds. Each building can be taken once, and you have only {MAX_PLOTS} plots.</p>
            <table className="w-full text-center text-sm">
              <thead><tr className="border-b border-gold-700/50"><th className="py-1 text-left">Building</th><th>Cost</th><th>Value</th><th>Value / gold</th></tr></thead>
              <tbody>{BUILDINGS.map((b) => (
                <tr key={b.id} className="border-b border-gold-700/20">
                  <td className="py-1 text-left"><Ico src={b.img} className="mr-2 h-8 w-10 align-middle" />{b.name}</td><td>{b.cost}</td><td>{valueOf(b)}</td><td>{(valueOf(b) / b.cost).toFixed(2)}</td>
                </tr>))}</tbody>
            </table>
            <p><b>Greedy</b> picks the best value-per-gold first. It is fast but can miss the best answer when the last pick leaves gold unused.</p>
            <p><b>Dynamic programming</b> fills a table <code>dp[i][w]</code> = best value using the first i buildings with w gold:
              <br /><code className="text-xs">dp[i][w] = max(dp[i-1][w], dp[i-1][w-cost] + value)</code></p>
            <p>Hint: unused gold is wasted prosperity, so compare combinations, not just single buildings.</p>
          </div>
        ) : (
          <ul className="list-disc space-y-2 pl-5 text-sm">
            <li>Click a building's <b>Build</b> button to place it on the next free plot.</li>
            <li>You have {BUDGET} gold and {MAX_PLOTS} plots. Each building can be built once.</li>
            <li>Click a built plot to demolish it and get the gold back.</li>
            <li>Press <b>Finish Kingdom</b> before the timer hits 0, or the game ends automatically.</li>
            <li>Your score is the total of all kingdom stats.</li>
          </ul>
        )}
        <div className="mt-5 text-center">
          <button onClick={onClose} className="rounded-lg border border-gold-700 bg-gold-500 px-6 py-2 font-semibold hover:bg-gold-300">Close</button>
        </div>
      </motion.div>
    </motion.div>
  );
}
