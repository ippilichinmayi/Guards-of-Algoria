import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BUILDINGS, BUDGET, MAX_PLOTS, TIME, STATS, META, byId, totals } from "./data.js";
import { sfx } from "./sfx.js";
import InfoModal from "./InfoModal.jsx";
import Ico from "./Ico.jsx";

// Place things using pixel coordinates of the 1672x941 art, converted to %.
const S = (x, y, w, h) => ({ left: `${x / 16.72}%`, top: `${y / 9.41}%`, width: `${w / 16.72}%`, height: `${h / 9.41}%` });
const PLOTS = [[598, 412, 232, 112], [866, 412, 222, 112], [1120, 412, 236, 112], [690, 570, 256, 136], [1027, 570, 256, 136]];
const TRAP = "polygon(8% 3%,97% 0%,100% 100%,0% 100%)";

const pill = "absolute flex items-center justify-center gap-[0.8cqw] rounded-full border-[0.2cqw] border-gold-500 bg-gradient-to-b from-[#4a2416] to-[#2a140c] font-display font-bold text-parchment-100 shadow-[0_0.3cqw_0.8cqw_rgba(0,0,0,.5)]";

function Num({ v }) {
  return <motion.span key={v} className="inline-block" initial={{ scale: 1.5, color: "#2f8a2f" }} animate={{ scale: 1, color: "#3a2416" }}>{v}</motion.span>;
}

export default function GameScreen({ onFinish }) {
  const [slots, setSlots] = useState(Array(MAX_PLOTS).fill(null));
  const [time, setTime] = useState(TIME);
  const [modal, setModal] = useState(null);
  const [muted, setMuted] = useState(false);
  const [toast, setToast] = useState(null);
  const [shake, setShake] = useState(null);
  const [atEnd, setAtEnd] = useState(false);
  const slotsRef = useRef(slots); slotsRef.current = slots;
  const done = useRef(false);

  const ids = slots.filter(Boolean);
  const t = totals(ids);
  const next = slots.indexOf(null);

  const finish = (reason) => {
    if (done.current) return;
    done.current = true;
    sfx("end", muted);
    onFinish({ ids: slotsRef.current.filter(Boolean), reason });
  };

  useEffect(() => {
    if (modal === "help") return;
    const iv = setInterval(() => setTime((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(iv);
  }, [modal]);
  useEffect(() => {
    if (time <= 0) finish("time");
    else if (time <= 10) sfx("tick", muted);
  }, [time]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const warn = (msg, id) => { setToast(msg); setShake(id); setTimeout(() => setShake(null), 400); sfx("error", muted); };

  const build = (id) => {
    if (done.current || slots.includes(id)) return;
    const b = byId[id];
    if (next < 0) return warn("All plots are full. Click a building to demolish it.", id);
    if (t.spent + b.cost > BUDGET) return warn(`Not enough gold for the ${b.name}.`, id);
    setSlots((s) => s.map((v, i) => (i === next ? id : v)));
    sfx("build", muted);
  };
  const demolish = (i) => setSlots((s) => s.map((v, k) => (k === i ? null : v)));

  const low = time <= 10;
  const rows = [[`${import.meta.env.BASE_URL}assets/gold.png`, "Gold Used", `${t.spent} / ${BUDGET}`], ["🏗️", "Buildings", `${ids.length} / ${MAX_PLOTS}`],
    ["✨", "Total Prosperity", t.score],
    ...STATS.map((s) => [s.icon, s.label, t[s.key]])];

  return (
    <motion.div className="absolute inset-0 z-30 overflow-hidden bg-oak-900"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
      <div className="stage select-none">
        <img src={`${import.meta.env.BASE_URL}game-bg.png`} alt="" draggable={false} className="absolute inset-0 h-full w-full object-cover" />

        {/* HUD */}
        <div className={`${pill} whitespace-nowrap text-[2.1cqw]`} style={S(553, 34, 280, 64)}><Ico src={`${import.meta.env.BASE_URL}assets/gold.png`} className="h-[3.6cqw] w-[3.6cqw]" />Gold: <Num2 v={BUDGET - t.spent} /></div>
        <div className={`${pill} whitespace-nowrap text-[2.1cqw]`} style={S(846, 34, 280, 64)}><span className="text-[2.4cqw]">🟩</span>Plots: {ids.length} / {MAX_PLOTS}</div>
        <motion.div className={`${pill} whitespace-nowrap text-[2.1cqw]`} style={S(1150, 34, 280, 64)}
          animate={low ? { scale: [1, 1.06, 1], borderColor: ["#d9a441", "#ff5a4a", "#d9a441"] } : {}}
          transition={{ duration: 1, repeat: Infinity }}>
          <span className="text-[2.4cqw]">⏳</span><span className={low ? "text-red-300" : ""}>Time: {time} s</span>
        </motion.div>
        <button aria-label="How to play" onClick={() => setModal("help")} className={`${pill} text-[2.4cqw] hover:brightness-125`} style={S(1502, 32, 66, 66)}>?</button>
        <button aria-label="Toggle sound" onClick={() => setMuted((m) => !m)} className={`${pill} text-[2.2cqw] hover:brightness-125`} style={S(1585, 32, 66, 66)}>{muted ? "🔇" : "🔊"}</button>

        {/* Left panel */}
        <div className="absolute flex flex-col rounded-[0.8cqw] border-[0.3cqw] border-gold-500 bg-gradient-to-b from-[#f5e4b8] to-[#ecd29c] px-[1.6cqw] pb-[1.4cqw] pt-[1.2cqw] shadow-[0_0_2cqw_rgba(0,0,0,.5)]"
          style={S(2, 158, 534, 776)}>
          <div className="pointer-events-none absolute inset-[0.5cqw] rounded-[0.5cqw] border border-gold-700/60" />
          <div className="mx-auto w-[22cqw] rounded-[0.8cqw] border-[0.2cqw] border-gold-500 bg-gradient-to-b from-[#7a1c1c] to-[#4a0f0f] py-[0.6cqw] text-center font-display text-[2cqw] font-bold text-parchment-100">Build Your Kingdom</div>
          <p className="mt-[0.9cqw] text-center font-display text-[1.3cqw] leading-snug text-oak-900">Maximize your kingdom&apos;s prosperity!</p>
          <div className="relative mt-[0.8cqw] min-h-0 flex-1">
            <div className="gold-scroll h-full overflow-y-auto overscroll-contain rounded-[0.5cqw] border border-gold-700/50 bg-parchment-100/30"
              onScroll={(e) => { const el = e.currentTarget; setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 4); }}>
              {BUILDINGS.map((b, i) => {
                const built = slots.includes(b.id);
                const afford = t.spent + b.cost <= BUDGET;
                return (
                  <motion.div key={b.id} className={`flex h-[8.6cqw] shrink-0 items-center border-b border-gold-700/30 px-[0.8cqw] ${built ? "bg-green-700/10" : ""}`}
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.05 }}>
                    <motion.img src={b.img} alt={b.name} draggable={false} whileHover={{ scale: 1.1, y: -2 }}
                      className={`h-[6.6cqw] w-[8cqw] shrink-0 object-contain drop-shadow-[0_0.3cqw_0.3cqw_rgba(60,35,10,.45)] ${built ? "opacity-60 saturate-50" : ""}`} />
                    <div className="ml-[0.6cqw] min-w-0 flex-1 font-display text-oak-900">
                      <div className="whitespace-nowrap text-[1.45cqw] font-bold leading-tight">{b.name}</div>
                      {Object.entries(b.gives).map(([k, v]) => (
                        <div key={k} className="flex items-center gap-[0.4cqw] text-[1.2cqw] leading-tight">
                          <Ico src={META[k].icon} className="h-[1.6cqw] w-[1.6cqw]" />{k === "income" ? "Gold" : META[k].label} +{v}
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col items-end gap-[0.5cqw] font-display">
                      <span className="text-[1.5cqw] font-bold text-oak-800">Cost: <span className={!built && !afford ? "text-red-600" : "text-oak-800"}>{b.cost}</span></span>
                      <motion.button onClick={() => build(b.id)} aria-disabled={built}
                        animate={shake === b.id ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                        whileHover={built ? {} : { scale: 1.07 }} whileTap={built ? {} : { scale: 0.94 }}
                        className={`w-[7.2cqw] rounded-[0.7cqw] border-[0.18cqw] py-[0.45cqw] text-[1.5cqw] font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-white
                          ${built ? "border-green-800 bg-green-700 text-green-100" : afford ? "border-gold-500 bg-gradient-to-b from-[#8a2020] to-[#4f1010] text-parchment-100" : "border-gold-700 bg-[#6b4a3a] text-parchment-100/60"}`}>
                        {built ? "Built ✓" : "Build"}
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <AnimatePresence>
              {!atEnd && (
                <motion.div className="pointer-events-none absolute inset-x-[0.2cqw] bottom-[0.2cqw] flex h-[4.5cqw] items-end justify-center rounded-b-[0.5cqw] bg-gradient-to-t from-[#ecd29c] via-[#ecd29c]/80 to-transparent pb-[0.3cqw] font-display text-[1.2cqw] font-bold text-red-900"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.span animate={{ y: [0, 3, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>▾ scroll for more</motion.span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <motion.button onClick={() => setModal("insight")} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            className="mx-auto mt-[1cqw] w-[28cqw] rounded-[1cqw] border-[0.2cqw] border-gold-500 bg-gradient-to-b from-[#4b2a8a] to-[#2a1659] py-[0.9cqw] font-display text-[1.9cqw] font-semibold text-parchment-100">
            📖 Knapsack Insight ›
          </motion.button>
        </div>

        {/* Interactive plots */}
        {PLOTS.map(([x, y, w, h], i) => {
          const id = slots[i];
          const b = id && byId[id];
          return (
            <div key={i} className="absolute" style={S(x - 8, y - 8, w + 16, h + 16)}>
              <AnimatePresence mode="wait">
                {b ? (
                  <motion.button key={id} aria-label={`Demolish ${b.name}`} title="Click to demolish"
                    onClick={() => demolish(i)} className="group absolute inset-0 focus:outline-none"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                    <div className="absolute inset-0 bg-gradient-to-b from-[#86b543] to-[#5f8f30] shadow-[inset_0_0_1.4cqw_rgba(40,70,10,.6)]" style={{ clipPath: TRAP }} />
                    <div className="absolute inset-x-0 bottom-[0.4cqw] flex justify-center">
                      <motion.img src={b.img} alt={b.name} draggable={false}
                        className="w-[15.5cqw] max-w-none drop-shadow-[0_0.5cqw_0.4cqw_rgba(0,0,0,.4)] transition-[filter] group-hover:brightness-110"
                        style={{ originY: 1 }}
                        initial={{ scale: 0, y: "-3cqw", opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 260, damping: 14 }} />
                    </div>
                    <motion.span className="absolute inset-x-0 bottom-[-0.6cqw] mx-auto w-fit rounded-full bg-oak-900/85 px-[1cqw] font-display text-[1.2cqw] font-semibold text-gold-300"
                      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>{b.name}</motion.span>
                    <span className="absolute right-[1.2cqw] top-[0.2cqw] hidden rounded-full bg-oak-900/85 px-[0.7cqw] font-display text-[1.3cqw] font-bold text-red-300 group-hover:block">✕</span>
                    <motion.span className="pointer-events-none absolute left-0 right-0 top-[1cqw] text-center font-display text-[2cqw] font-bold text-red-700 [text-shadow:0_0_0.4cqw_#fff]"
                      initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: "-4cqw" }} transition={{ duration: 1.2 }}>-{b.cost}</motion.span>
                    <motion.span className="pointer-events-none absolute left-1/2 top-1/2 h-[6cqw] w-[6cqw] -ml-[3cqw] -mt-[3cqw] rounded-full border-[0.3cqw] border-gold-300"
                      initial={{ scale: 0.3, opacity: 1 }} animate={{ scale: 3, opacity: 0 }} transition={{ duration: 0.7 }} />
                  </motion.button>
                ) : (
                  <motion.button key="empty" aria-label={`Empty plot ${i + 1}`}
                    onClick={() => setToast("Pick a building from the left panel.")}
                    className="absolute inset-0 focus:outline-none" style={{ clipPath: TRAP }}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    whileHover={{ backgroundColor: "rgba(255,230,140,.28)", scale: 1.03 }}>
                    {i === next && (
                      <motion.span className="absolute inset-0 bg-amber-200" animate={{ opacity: [0, 0.3, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
                    )}
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Right panel */}
        <div className="absolute flex flex-col overflow-hidden rounded-[0.8cqw] border-[0.25cqw] border-gold-500 bg-gradient-to-b from-[#f5e4b8] to-[#ecd29c] px-[1.2cqw] pt-[0.9cqw] shadow-[0_0_1.6cqw_rgba(0,0,0,.5)]"
          style={S(1380, 165, 284, 520)}>
          <div className="mx-auto w-full shrink-0 rounded-[0.7cqw] border-[0.18cqw] border-gold-500 bg-gradient-to-b from-[#7a1c1c] to-[#4a0f0f] py-[0.4cqw] text-center font-display text-[1.5cqw] font-bold text-parchment-100">Kingdom Stats</div>
          <div aria-label="Kingdom statistics" role="region" tabIndex={0} className="gold-scroll mt-[0.6cqw] min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain">
            {rows.map(([ic, label, v]) => (
              <div key={label} className="flex items-center justify-between gap-[0.4cqw] whitespace-nowrap border-b border-gold-700/30 py-[0.55cqw] font-display text-[1.05cqw] text-oak-900 last:border-0">
                <span className="shrink-0"><Ico src={ic} className="mr-[0.3cqw] h-[1.5cqw] w-[1.5cqw] align-middle text-[1.3cqw]" />{label}:</span><b className="shrink-0"><Num v={v} /></b>
              </div>
            ))}
          </div>
        </div>

        {/* Finish */}
        <motion.button onClick={() => finish("finished")}
          className="absolute flex items-center justify-center gap-[1cqw] whitespace-nowrap border-[0.3cqw] border-gold-500 bg-gradient-to-b from-green-600 via-green-800 to-green-900 font-display text-[2.4cqw] font-bold text-parchment-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
          style={{ ...S(1190, 816, 462, 98), clipPath: "polygon(5% 0,95% 0,100% 50%,95% 100%,5% 100%,0 50%)", textShadow: "0 0.2cqw 0.3cqw rgba(0,0,0,.7)" }}
          animate={next < 0 ? { filter: ["brightness(1)", "brightness(1.35)", "brightness(1)"] } : {}}
          transition={{ duration: 1.2, repeat: Infinity }} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
          🏰 Finish Kingdom
        </motion.button>

        <AnimatePresence>
          {toast && (
            <motion.div className="absolute left-1/2 top-[13%] z-20 -translate-x-1/2 rounded-full border-[0.2cqw] border-gold-500 bg-oak-900/95 px-[2cqw] py-[0.8cqw] font-display text-[1.5cqw] text-gold-300"
              initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{toast}</motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>{modal && <InfoModal key={modal} kind={modal} onClose={() => setModal(null)} />}</AnimatePresence>
    </motion.div>
  );
}

function Num2({ v }) {
  return <motion.span key={v} initial={{ scale: 1.4, color: "#f6d77a" }} animate={{ scale: 1, color: "#fbefc9" }}>{v}</motion.span>;
}
