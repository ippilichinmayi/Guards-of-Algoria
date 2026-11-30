import { motion } from "framer-motion";

const CONTENT = {
  settings: {
    title: "Settings",
    body: (
      <div className="space-y-4">
        {["Music volume", "Effects volume"].map((l) => (
          <label key={l} className="block">
            <span className="mb-1 block text-sm">{l}</span>
            <input type="range" defaultValue={70} className="w-full accent-amber-700" />
          </label>
        ))}
        <label className="flex items-center justify-between text-sm">
          Fullscreen
          <input type="checkbox" className="h-4 w-4 accent-amber-700" onChange={(e) =>
            e.target.checked ? document.documentElement.requestFullscreen?.() : document.exitFullscreen?.()} />
        </label>
      </div>
    ),
  },
  credits: {
    title: "Credits",
    body: (
      <div className="space-y-2 text-center text-sm">
        <p>Design and code: Ippili Chinmayi</p>
        <p>Built with React, Vite, Framer Motion and Tailwind CSS</p>
      </div>
    ),
  },
  exit: {
    title: "Leave Algoria?",
    body: <p className="text-center text-sm">Unsaved progress will be lost.</p>,
  },
};

export default function Modal({ kind, onClose }) {
  const { title, body } = CONTENT[kind];
  return (
    <motion.div
      className="absolute inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-label={title}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 40, scale: 0.92, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 20, scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="w-full max-w-md rounded-xl border-2 border-gold-500 bg-gradient-to-b from-parchment-100 to-parchment-300
                   p-6 font-display text-oak-900 shadow-2xl"
      >
        <h2 className="mb-4 text-center text-2xl font-bold">{title}</h2>
        {body}
        <div className="mt-6 flex justify-center gap-3">
          {kind === "exit" && (
            <button onClick={() => window.close()}
              className="rounded-lg border border-gold-700 bg-oak-800 px-5 py-2 text-gold-300 hover:bg-oak-700">
              Exit
            </button>
          )}
          <button onClick={onClose}
            className="rounded-lg border border-gold-700 bg-gold-500 px-5 py-2 font-semibold hover:bg-gold-300">
            {kind === "exit" ? "Stay" : "Close"}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
