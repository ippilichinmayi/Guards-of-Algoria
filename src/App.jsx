import { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Modal from "./Modal.jsx";
import ChallengeScreen from "./ChallengeScreen.jsx";
import GameScreen from "./GameScreen.jsx";
import ResultScreen from "./ResultScreen.jsx";

const MENU = [
  { id: "new", label: "New Game" },
  { id: "settings", label: "Settings" },
  { id: "credits", label: "Credits" },
  { id: "exit", label: "Exit" },
];

const panelVariants = {
  hidden: { x: "-110%", opacity: 0 },
  show: {
    x: 0, opacity: 1,
    transition: { type: "spring", stiffness: 90, damping: 18, delay: 0.5, staggerChildren: 0.11, delayChildren: 0.9 },
  },
};
const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 140, damping: 16 } },
};

function Dust() {
  const motes = useMemo(
    () => Array.from({ length: 26 }, () => ({
      left: Math.random() * 100, top: 35 + Math.random() * 55,
      size: 0.25 + Math.random() * 0.4, dur: 7 + Math.random() * 8, delay: Math.random() * 6,
    })), []);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {motes.map((m, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-amber-200"
          style={{ left: `${m.left}%`, top: `${m.top}%`, width: `${m.size}cqw`, height: `${m.size}cqw`, filter: "blur(0.1cqw)" }}
          animate={{ y: ["0cqw", "-8cqw"], x: ["0cqw", "2cqw", "-1cqw"], opacity: [0, 0.7, 0] }}
          transition={{ duration: m.dur, delay: m.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [modal, setModal] = useState(null);
  const [screen, setScreen] = useState("title");
  const [result, setResult] = useState(null);

  const onSelect = (id) => {
    if (id === "new") setScreen("challenge");
    else setModal(id);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-full w-full overflow-hidden bg-oak-900">
        <div className="stage select-none">
          {/* Scene background, slow cinematic push-in */}
          <motion.img
            src={`${import.meta.env.BASE_URL}bg.png`} alt="" draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.4, ease: "easeOut" }}
          />

          <Dust />

          {/* Title glow: sits over the logo baked into the art */}
          <motion.div
            className="pointer-events-none absolute"
            style={{ left: "32%", top: "27%", width: "37%", height: "36%", mixBlendMode: "screen",
              background: "radial-gradient(ellipse at center, rgba(255,200,90,.55), transparent 65%)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.55, 0.15, 0.5, 0.15] }}
            transition={{ duration: 6, delay: 1.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          />

          {/* Menu panel (opaque, drawn over the one in the art) */}
          <motion.nav
            aria-label="Main menu"
            variants={panelVariants} initial="hidden" animate="show"
            className="absolute flex flex-col items-center rounded-[0.7cqw] border-[0.2cqw] border-gold-500
                       bg-gradient-to-b from-oak-800 via-oak-700 to-oak-800 shadow-[0_0_2cqw_rgba(0,0,0,.6),inset_0_0_2cqw_rgba(0,0,0,.7)]"
            style={{ left: "1.9%", top: "25.7%", width: "17.8%", height: "59%" }}
          >
            <div className="pointer-events-none absolute inset-[0.5cqw] rounded-[0.4cqw] border border-gold-700/70" />
            <motion.div variants={itemVariants} className="mt-[1.6cqw] text-[1.4cqw] leading-none text-gold-500">❖</motion.div>

            <div className="mt-[2.2cqw] flex w-full flex-col items-center gap-[1.15cqw]">
              {MENU.map(({ id, label }) => (
                <motion.button
                  key={id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.06, boxShadow: "0 0 1.6cqw rgba(246,215,122,.85)" }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelect(id)}
                  className="relative w-[14.8cqw] rounded-[1.2cqw] border-[0.18cqw] border-gold-500
                             bg-gradient-to-b from-parchment-100 via-parchment-300 to-parchment-500
                             py-[0.8cqw] font-display text-[1.45cqw] font-semibold uppercase-none tracking-wide
                             text-oak-900 shadow-[inset_0_0.1cqw_0.2cqw_rgba(255,255,255,.8),0_0.3cqw_0.6cqw_rgba(0,0,0,.5)]
                             focus:outline-none focus-visible:ring-[0.25cqw] focus-visible:ring-white"
                  style={{ fontVariant: "small-caps" }}
                >
                  <span className="absolute left-[0.5cqw] top-1/2 h-[0.6cqw] w-[0.6cqw] -translate-y-1/2 rotate-45 bg-gold-700" />
                  {label}
                  <span className="absolute right-[0.5cqw] top-1/2 h-[0.6cqw] w-[0.6cqw] -translate-y-1/2 rotate-45 bg-gold-700" />
                </motion.button>
              ))}
            </div>

            <motion.svg variants={itemVariants} viewBox="0 0 64 64" className="absolute bottom-[1.2cqw] w-[4.2cqw] fill-gold-500">
              <path d="M8 58V30h6v-8h4v8h4V14l-2-3h14l-2 3v16h4v-8h4v8h6v28H8Zm20-16a4 4 0 0 0-4 4v12h8V46a4 4 0 0 0-4-4Z" />
            </motion.svg>
          </motion.nav>

          {/* Version */}
          <p className="absolute bottom-[1cqw] right-[1.4cqw] font-display text-[0.9cqw] text-parchment-100/70 drop-shadow">v0.1.0</p>
        </div>

        <AnimatePresence>
          {modal && <Modal key={modal} kind={modal} onClose={() => setModal(null)} />}
        </AnimatePresence>

        {/* New Game opens the challenge briefing */}
        <AnimatePresence>
          {screen === "challenge" && <ChallengeScreen key="challenge" onBack={() => setScreen("title")} onStart={() => setScreen("game")} />}
          {screen === "game" && <GameScreen key="game" onFinish={(r) => { setResult(r); setScreen("result"); }} />}
          {screen === "result" && <ResultScreen key="result" result={result} onRetry={() => setScreen("challenge")} onMenu={() => setScreen("title")} />}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
