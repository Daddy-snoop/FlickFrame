# Flickframe — Movie Review Mini Project

A complete **React JS + Tailwind CSS** responsive movie discovery and rating application, built for the HCL GUVI Movie Review assignment. The brief allows mock JSON or a public movie API. This implementation deliberately uses a fully local mock catalog of 12 fictional films, original illustrated SVG posters, and editable browser-local star ratings. No API key, Express server, database, account, or paid service is needed for this specific mini project.

## 1. Requirements and VS Code setup

- Install Node.js 22 LTS from [nodejs.org](https://nodejs.org/) (Node 20+ is supported; Netlify uses 22).
- Install [VS Code](https://code.visualstudio.com/) and [Git](https://git-scm.com/) if not already installed.
- Optional VS Code extensions: **Tailwind CSS IntelliSense** by Tailwind Labs, **Prettier - Code formatter** by Prettier, and ES7+ React/Redux/React-Native snippets. Extensions are not required to run this project.
- Extract the project ZIP. In VS Code choose File → Open Folder and select the extracted `flickframe` folder (the folder containing package.json). Open Terminal → New Terminal.

Check installations:
```bash
node -v
npm -v
git --version
```

Install and run:
```bash
npm ci
npm run dev
```

If a package-lock.json was removed, use `npm install` instead of `npm ci`. Open the local URL printed by Vite, normally http://localhost:5173. Stop using Ctrl+C. If another process owns port 5173 Vite will print an alternate port.

Windows PowerShell: if script execution policy blocks npm.ps1, use `npm.cmd ci` and `npm.cmd run dev` or open a Command Prompt terminal in VS Code. You do not need to change your system policy.

## 2. Folder structure

```
flickframe/
├── public/
│   ├── favicon.svg
│   └── posters/          # Original SVG film illustrations
├── src/
│   ├── components/
│   │   ├── Filters.jsx   # Search, genre, year and rating filters
│   │   ├── Icon.jsx      # Reusable inline SVG icons
│   │   ├── MovieCard.jsx # Poster, title, metadata, average score
│   │   ├── MovieDetails.jsx # Accessible details dialog
│   │   └── RatingStars.jsx  # Keyboard-accessible rating form
│   ├── data/
│   │   └── movies.json   # 12 fictional movies and mock community ratings
│   ├── hooks/
│   │   └── useRatings.js # Local state and browser persistence
│   ├── utils/
│   │   └── movies.js    # Filtering, sorting, rating and date functions
│   ├── App.jsx           # Application layout and state
│   ├── index.css         # Tailwind directives + responsive styles
│   └── main.jsx          # React entry point
├── test/
│   └── movies.test.js
├── .gitignore
├── .nvmrc
├── index.html
├── netlify.toml
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 3. Feature checklist

| Requirement | Implementation |
| --- | --- |
| Movie list with title, poster, release year, genre | Responsive cards from local JSON with 12 fictional films |
| Responsive, easy to browse | 2–5-column layout, mobile-friendly filter controls, detail dialog |
| Search by title | Case-insensitive partial search |
| Genre, year, rating filters | Three combinable dropdowns, reset and empty state |
| Movie details | Description, cast, director, runtime, full release date, genres, average and votes |
| Star-based rating | 1–5 accessible radio controls; edit or remove one rating per film |
| Average displayed on each movie | Mock community average plus the current browser’s vote |
| UI updates after rating | Immediate state update, card indicator, My ratings view |
| React hooks | useState, useEffect, useMemo, useRef; custom useRatings |
| Tailwind CSS | Compiled Tailwind utility classes and custom CSS for polished responsive styling |

The average calculation is `(seed average × seed votes + personal rating) / (seed votes + 1)`, rounded to one decimal. If there is no personal rating, the seed average is used. Replacing a rating replaces—not duplicates—the personal vote. Removing it restores the seed data. This is a demo; ratings are stored in this browser's localStorage, not shared across users or synced to devices. The UI labels the data as mock.

## 4. Verify the code

```bash
npm test
npm run build
npm run preview
```

The tests use Node's built-in test runner; no test framework download is needed beyond the project dependencies. `npm run build` produces the `dist/` directory. Preview opens the production build, normally http://localhost:4173.

The included project was verified with a successful dependency install, all 9 Node tests passing, a successful production build, and automated Chromium interactions covering search, combined filters, details, editable ratings, average updates, reload persistence, removal, top-rated sorting, empty states and horizontal-overflow checks at 390px, 768px and 1440px. No JavaScript errors or failed requests were observed during those checks. Final GitHub and Netlify publishing remains for you to perform with your own account.

Manual browser checklist:

1. Open the app. Confirm the 12 cards and local poster images appear.
2. Type "midnight" in the search field; result should show Midnight Signal only.
3. Reset, pick Adventure, 2025, and 4.5+ stars. Only The Last Horizon should remain.
4. Open a movie's details; verify synopsis, cast, release date, runtime and genres.
5. Select a rating from 1–5. The rating saves immediately and card shows Rated. Change it and verify the average recalculates without increasing the vote count.
6. Close the dialog and choose My ratings. The rated movie appears; reload and select My ratings again to verify persistence. Remove its rating in details and verify it disappears.
7. Use Top rated, verify descending scores. Search for nonsense; verify empty state and reset.
8. Resize the browser or use DevTools (Ctrl+Shift+M in Chrome DevTools) for mobile and tablet. Check no horizontal scrolling. Use Tab/arrow keys to move through the rating controls; Escape closes the movie dialog.

## 5. Upload to GitHub

Create an empty repository on your GitHub account (do not initialize with a README if pushing this existing folder). Keep it private unless you are required to share the code for evaluation and are permitted to publish it.

```bash
git init
git add .
git commit -m "Build Flickframe movie review app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/flickframe.git
git push -u origin main
```

Replace the remote URL with the one from your own GitHub repository. Authenticate privately if GitHub asks. If this is your first commit, Git may ask for your name and email; configure them using `git config user.name "Your Name"` and `git config user.email "your-verified-email"` inside the repository.

## 6. Deploy to Netlify

1. Sign in to Netlify and choose Add new project → Import an existing project (wording may vary).
2. Choose GitHub, authorize your repository and select flickframe.
3. The included netlify.toml specifies **build: npm run build**, **publish: dist**, **Node 22**. Keep the base directory blank when package.json is at the repository root.
4. Deploy. Open the provided site URL and repeat the manual checks in your browser.
5. To deploy changes later, commit and push them to GitHub; Netlify rebuilds your site.

No environment variables or API credentials are required. This app uses a single React page with a native detail dialog, so no SPA route redirects are required.

Official reference: [Netlify Vite deployment guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/).

## 7. Explain the project in an evaluation

- React renders movie cards from a static JSON array. Data stays separate from components.
- App stores the current search/filter values and selected movie ID with useState. useMemo derives filtered results; source data is never mutated.
- MovieDetails uses a native modal dialog, giving keyboard focus and Escape support. RatingStars presents five native radio inputs with SVG star icons.
- useRatings initializes state from localStorage and synchronizes updates in useEffect. Each movie ID maps to one integer rating. Invalid storage values are discarded and unavailable storage falls back to session memory.
- Pure utility functions handle the weighted mock average, filtering, sorting and date formatting, enabling automated tests.
- Tailwind CSS utilities and breakpoint rules create responsive layouts on phones, tablets, and desktops.
- For a production multi-user app, replace mock JSON with an API adapter and add authenticated backend/database persistence. Do not store private API keys in frontend Vite variables; those are exposed in the browser.

Optional future integration: [TMDB API getting started](https://developer.themoviedb.org/docs/getting-started). The API requires registration and credentials; mock JSON is allowed by the current assignment, so there is no setup burden or dependency on network access at runtime.

All movie metadata and poster artwork in this repository are fictional, made for the demo. No copyrighted movie footage, soundtrack, or external poster assets are included.
