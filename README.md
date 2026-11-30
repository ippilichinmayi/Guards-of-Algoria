# Guards of Algoria

<p align="center">
  <img src="public/bg.png" alt="Guards of Algoria title-screen artwork" width="100%" />
</p>

<p align="center">
  <strong>Build a prosperous kingdom. Spend wisely. Master the 0/1 Knapsack problem.</strong>
</p>

<p align="center">
  <a href="https://ippilichinmayi.github.io/Guards-of-Algoria/">Play the game</a>
  ·
  <a href="https://github.com/ippilichinmayi/Guards-of-Algoria">Source code</a>
</p>

## About

**Guards of Algoria** is a short, interactive kingdom-building game that turns the classic **0/1 Knapsack problem** into a resource-management challenge.

You are the ruler of Algoria. Your treasury has a limited amount of gold and your kingdom has only a few plots available. Choose which buildings to construct before time runs out, balancing their costs against the prosperity they provide. The goal is to get the highest possible kingdom score without exceeding either limit.

## Game objective

| Resource | Limit |
| --- | ---: |
| Starting treasury | 100 gold coins |
| Building plots | 5 |
| Time | 90 seconds |

Each building can be selected **at most once**. Every building has a construction cost and contributes to one or more kingdom stats, such as population, defence, knowledge, happiness, food, and gold income.

Your prosperity score is the sum of the rewards provided by all the buildings you construct.

## How to play

1. Open the [game](https://ippilichinmayi.github.io/Guards-of-Algoria/) and select **New Game**.
2. Read the challenge briefing and start the countdown.
3. Browse the building list on the left side of the game screen.
4. Select **Build** to place a building on the next available plot.
5. Keep an eye on your remaining gold, occupied plots, and timer.
6. Click a constructed building on the map to demolish it and recover its cost.
7. Select **Finish Kingdom** before the timer expires. If time reaches zero, your kingdom is evaluated automatically.
8. Review your prosperity score, efficiency, rating, and the optimal kingdom.

Use the **?** button during the game for the rules, and open **Knapsack Insight** to learn how the challenge maps to the algorithm.

## The 0/1 Knapsack connection

The game models each building as an item in a 0/1 Knapsack problem:

| Game concept | Knapsack concept |
| --- | --- |
| Gold available (100) | Capacity of the knapsack |
| Building construction cost | Item weight |
| Total stats/rewards from a building | Item value |
| Construct or skip a building | Include or exclude an item |
| Five building plots | Additional item-count constraint |

For each building \(i\), let:

- \(w_i\) be its gold cost.
- \(v_i\) be the total prosperity it contributes.
- \(x_i \in \{0,1\}\) indicate whether it is selected.

The objective is to maximise:

\[
\max \sum_i v_i x_i
\]

subject to:

\[
\sum_i w_i x_i \leq 100, \qquad \sum_i x_i \leq 5
\]

This is a 0/1 selection problem: a building is either constructed once or not constructed.

### Dynamic programming intuition

A standard 0/1 Knapsack solution can use a DP state where \(dp[i][w]\) represents the maximum value achievable using the first \(i\) buildings with a gold capacity of \(w\).

For a building with cost \(c_i\) and value \(v_i\):

\[
dp[i][w] = \max\left(dp[i-1][w],\ dp[i-1][w-c_i] + v_i\right)
\]

The two choices are:

- **Skip it:** keep the best value without the current building.
- **Build it:** add its value to the best solution that has enough remaining capacity.

The game’s **Knapsack Insight** panel introduces this recurrence and contrasts the idea with a greedy value-per-gold choice. The current result-screen benchmark enumerates possible building subsets to calculate the best achievable score for this small set of buildings; it is not a DP implementation.

## Features

- Story-driven, medieval kingdom-building theme.
- Interactive building selection and placement across five plots.
- Resource tracking for gold, plots, time, and kingdom stats.
- Validation when the treasury is insufficient or all plots are occupied.
- Demolish-and-rebuild mechanic to reclaim spent gold.
- Countdown timer with sound effects and a mute control.
- Animated transitions, feedback, and result evaluation.
- Knapsack learning panel with building costs, values, greedy intuition, and the DP recurrence.
- End-of-game comparison against the best possible building combination.
- Responsive game stage designed around illustrated scene backgrounds.

## Tech stack

- **React 18** – component-based user interface.
- **Vite 5** – development server and production build.
- **Tailwind CSS 3** – utility-first styling.
- **Framer Motion** – animations and transitions.
- **JavaScript (ES modules)** – game logic and data.

## Project structure

```text
Guards-of-Algoria/
├── public/
│   ├── assets/              # Building illustrations and stat icons
│   ├── bg.png               # Main menu background
│   ├── challenge-bg.png     # Challenge briefing background
│   └── game-bg.png          # Gameplay/result background
├── src/
│   ├── App.jsx              # Main menu and screen navigation
│   ├── ChallengeScreen.jsx  # Challenge briefing and countdown
│   ├── GameScreen.jsx       # Main gameplay, timer, plots, and HUD
│   ├── ResultScreen.jsx     # Score, rating, and optimal comparison
│   ├── InfoModal.jsx        # How to Play and Knapsack Insight
│   ├── Modal.jsx            # Settings, credits, and exit dialogs
│   ├── data.js              # Building data, constraints, scoring, optimum
│   ├── Ico.jsx               # Image/icon helper
│   ├── sfx.js                # Sound effects
│   ├── index.css             # Global styles
│   └── main.jsx              # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Run locally

### Prerequisites

- [Node.js](https://nodejs.org/) (Node.js 20 or newer recommended)
- npm

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/ippilichinmayi/Guards-of-Algoria.git
cd Guards-of-Algoria
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`) in the terminal.

### Production build

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Deployment

The project is deployed using **GitHub Pages**. A GitHub Actions workflow builds the Vite application and publishes the generated site when changes are pushed to the `main` branch.

Live URL: **https://ippilichinmayi.github.io/Guards-of-Algoria/**

> The Vite `base` setting is configured for the repository subpath (`/Guards-of-Algoria/`) so that bundled assets and public images resolve correctly on GitHub Pages.

## Screenshots

The repository currently contains the game's illustrated background artwork, but not captured screenshots of the running interface. Add genuine gameplay captures here when available—for example:

- Main menu
- Challenge briefing
- Active gameplay (showing the building list, plots, and resource HUD)
- Final kingdom evaluation

Recommended file paths: `screenshots/main-menu.png`, `screenshots/challenge.png`, `screenshots/gameplay.png`, and `screenshots/results.png`. Once those files are committed, embed them here with Markdown image links.

## Credits

**Design and development:** Ippili Chinmayi

Built with React, Vite, Tailwind CSS, and Framer Motion.
