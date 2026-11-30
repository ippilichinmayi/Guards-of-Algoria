<<<<<<< HEAD
# Guards of Algoria – title screen

    npm install
    npm run dev

Open the URL Vite prints (http://localhost:5173).

Notes
- `public/bg.png` (title) and `public/challenge-bg.png` (briefing) are your uploaded art; New Game opens the briefing, Esc or Back returns. The logo is baked into it; the menu panel is real React drawn over it.
- For a fully code-driven screen, replace `public/bg.png` with a version of the art that has no menu or logo, then add your own logo component.
- The logo in the art reads "Gaurds"; regenerate it as "Guards" if that is a typo.

## Game flow
Title → New Game → Briefing → Start the challenge (3-2-1) → Kingdom Builder (60 s) → Evaluation.
The timer ends the game automatically at 0. Click a built plot to demolish it and refund its gold.
Each building is a 0/1 knapsack item; `src/data.js` holds costs, rewards and the optimal-solution check.

## Assets
`public/assets/*.png` are sprites cut from your building sheet (10 buildings + 6 resource icons) with the background removed.
The building list is scrollable and holds 10 buildings (only 5 plots), so choices matter; the best set is Farm + Market + Library + Garden (235).
=======
# Guards-of-Algoria
>>>>>>> b355f7b7725f2118bc23d3270b5c857f6edc76cd
