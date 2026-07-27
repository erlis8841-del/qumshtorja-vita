# Qumshtorja Vita — Full-Stack Website + Browser Game

> **For Hermes:** Execute this plan task-by-task using terminal, write_file, patch, and delegate_task for parallel work.

**Goal:** Build a production-ready full-stack dairy company website with an integrated Phaser 3 browser game, JWT auth, admin dashboard, and leaderboard.

**Architecture:** Monorepo with `client/` (React+Vite+Tailwind), `server/` (Express+MongoDB), and `game/` (Phaser 3 bundled into client). REST API with JWT auth.

**Tech Stack:** React 18, Vite, Tailwind CSS, Framer Motion, React Router 6, Express 4, MongoDB (Mongoose), Phaser 3, JWT (bcrypt + jsonwebtoken)

**Note:** MongoDB will use a JSON-file fallback (lowdb) for local dev since MongoDB isn't installed. Production would use Atlas/self-hosted.

---

## Phase 1: Project Scaffold

### Task 1: Initialize monorepo structure
**Files:** `package.json`, `client/`, `server/`
- Create root `package.json` with workspaces
- Scaffold Vite+React client
- Scaffold Express server
- Set up shared `.gitignore`, `.env.example`

### Task 2: Install all dependencies
**Files:** `client/package.json`, `server/package.json`
- Client: react, react-dom, react-router-dom, tailwindcss, framer-motion, phaser, axios
- Client dev: @vitejs/plugin-react, autoprefixer, postcss
- Server: express, mongoose, jsonwebtoken, bcryptjs, cors, dotenv, lowdb (MongoDB fallback)
- Server dev: nodemon, concurrently

### Task 3: Tailwind + Vite config
**Files:** `client/tailwind.config.js`, `client/postcss.config.js`, `client/vite.config.js`, `client/index.html`
- Tailwind with Vita brand colors (green #2d8a4e, blue #1e5fbb, cream #fef9ef)
- Custom fonts (Inter)
- Vite proxy for `/api` → `localhost:5000`
- Dark mode class strategy

---

## Phase 2: Backend Core

### Task 4: Express server entry + middleware
**Files:** `server/index.js`, `server/config/db.js`
- Express app with cors, json parsing, morgan logging
- MongoDB connection (with lowdb fallback for local dev)
- Environment variable loading

### Task 5: User model + auth routes
**Files:** `server/models/User.js`, `server/routes/auth.js`, `server/middleware/auth.js`
- User schema: username, email, passwordHash, avatar, role (user/admin), achievements, createdAt
- POST `/api/auth/register` — hash password, create user, return JWT
- POST `/api/auth/login` — verify password, return JWT
- GET `/api/auth/me` — protected, return current user
- JWT middleware: verify token, attach user to req

### Task 6: Product model + routes
**Files:** `server/models/Product.js`, `server/routes/products.js`
- Product schema: name, description, image, category, nutritionFacts, featured
- GET `/api/products` — all products
- GET `/api/products/:id` — single product
- POST `/api/products` — admin only, create
- PUT `/api/products/:id` — admin only, update
- DELETE `/api/products/:id` — admin only, delete

### Task 7: Score model + leaderboard routes
**Files:** `server/models/Score.js`, `server/routes/scores.js`
- Score schema: userId, username, score, accuracy, completionTime, level, date
- GET `/api/scores/leaderboard` — top 20, sorted by score desc
- GET `/api/scores/me` — protected, user's scores
- POST `/api/scores` — protected, submit new score

### Task 8: Admin routes
**Files:** `server/routes/admin.js`
- GET `/api/admin/users` — admin only, list all users
- GET `/api/admin/stats` — admin only, dashboard stats
- PUT `/api/admin/users/:id/role` — admin only, change role

---

## Phase 3: Frontend — Layout & Pages

### Task 9: App shell + routing + Navbar
**Files:** `client/src/App.jsx`, `client/src/main.jsx`, `client/src/components/Navbar.jsx`, `client/src/components/Footer.jsx`
- React Router with all routes
- Navbar: logo, nav links, dark/light toggle, auth buttons
- Footer: links, social icons, copyright
- Layout wrapper with Framer Motion page transitions

### Task 10: Auth context + pages
**Files:** `client/src/context/AuthContext.jsx`, `client/src/pages/Login.jsx`, `client/src/pages/Register.jsx`
- AuthContext with login, register, logout, user state
- JWT stored in localStorage
- Login page: form with email/password
- Register page: form with username/email/password
- Protected route wrapper component

### Task 11: Home page
**Files:** `client/src/pages/Home.jsx`, `client/src/components/Hero.jsx`, `client/src/components/ProductCard.jsx`
- Hero: dairy-themed gradient background, headline, CTA "Play the Quality Challenge"
- Featured products grid (3 cards)
- Stats section (years, products, customers)
- Animated entrance with Framer Motion

### Task 12: About page
**Files:** `client/src/pages/About.jsx`
- Company history timeline
- Mission statement
- Quality standards section with icons
- Sustainability section
- Team values

### Task 13: Products page
**Files:** `client/src/pages/Products.jsx`
- Grid of product cards from API
- Each card: image placeholder, name, description, nutrition facts
- Products: Milk, Yogurt, Cheese, Butter, Cream, Chocolate Milk
- Filter/search

### Task 14: Recipes page
**Files:** `client/src/pages/Recipes.jsx`
- Recipe cards using Vita products
- 6 healthy recipes with ingredients and instructions
- Smoothies, pancakes, sauces, desserts

### Task 15: Nutrition page
**Files:** `client/src/pages/Nutrition.jsx`
- Calcium benefits section
- Protein information
- Vitamins breakdown
- Healthy eating tips
- Visual infographic-style layout

### Task 16: Contact page
**Files:** `client/src/pages/Contact.jsx`
- Contact form (name, email, message)
- Google Maps placeholder (styled div with Vita address)
- Social media links
- Business hours

### Task 17: Profile page
**Files:** `client/src/pages/Profile.jsx`
- Avatar (gravatar-style)
- Stats: games played, highest score, best accuracy, fastest completion
- Achievement badges grid
- Recent scores list
- Progress bars

### Task 18: Leaderboard page
**Files:** `client/src/pages/Leaderboard.jsx`
- Top 20 table: rank, username, score, accuracy, completion time
- Current user highlighted
- Filters: all-time, weekly, daily
- Animated ranking numbers

### Task 19: Admin dashboard
**Files:** `client/src/pages/AdminDashboard.jsx`, `client/src/components/admin/ProductManager.jsx`
- Stats overview cards
- Product CRUD table
- User list
- Leaderboard management
- Protected: admin role only

---

## Phase 4: The Game — Vita Quality Control Challenge

### Task 20: Phaser 3 game setup
**Files:** `client/src/game/Game.jsx`, `client/src/game/config.js`, `client/src/game/scenes/BootScene.js`
- Phaser game container React component
- Game config: 800x600, scale manager for responsiveness
- Boot scene: load assets, show loading bar
- Asset generation (programmatic — no external images needed)

### Task 21: Game state manager
**Files:** `client/src/game/GameState.js`
- Singleton state: score, level, accuracy, combo, timer, stars
- Level unlock tracking
- Score submission to API
- Local autosave to localStorage

### Task 22: Level 1 — Farm Inspection
**Files:** `client/src/game/scenes/FarmScene.js`
- Background: barn with cows, machines, water trough
- 8 inspectable items (healthy cows, clean barn, fresh water, good feed, sanitized machine, + 3 more)
- 3-4 random defects per play
- Click to inspect → correct (+10) or wrong (-5)
- Defect items show repair animation → green checkmark
- 60-second timer
- Star rating at end

### Task 23: Level 2 — Factory Inspection
**Files:** `client/src/game/scenes/FactoryScene.js`
- Background: factory floor with tanks, conveyors, workers
- 8 inspectable items (machines, tanks, workers' gloves/hairnets, temperature gauge, cleaning stations, storage)
- More defects (5-6), shorter timer (50s)
- Same scoring mechanics

### Task 24: Level 3 — Packaging Inspection
**Files:** `client/src/game/scenes/PackagingScene.js`
- Conveyor belt with moving product packages
- Check: label, expiration date, bottle cap, damage, barcode, flavor
- Player clicks defective packages → they move to reject bin
- Correct products continue on belt
- Timer: 45 seconds, faster conveyor

### Task 25: Level 4 — Truck Inspection
**Files:** `client/src/game/scenes/TruckScene.js`
- Truck with 7 inspectable areas (refrigeration, fuel, products, cleanliness, driver checklist, door locks, GPS)
- 4-5 random defects
- After all fixed → truck animation drives away
- Timer: 50 seconds

### Task 26: Level 5 — Delivery (Driving)
**Files:** `client/src/game/scenes/DeliveryScene.js`
- Side-scrolling or top-down driving
- Vita truck, avoid obstacles (traffic, roadblocks, potholes)
- Arrow keys / WASD control
- Timer counts down, deliver before time expires
- Score based on time remaining + items intact

### Task 27: Game UI overlay + menus
**Files:** `client/src/game/scenes/UIScene.js`, `client/src/game/components/HUD.js`
- HUD: score, timer, combo counter, level indicator
- Pause menu (overlay)
- Score summary screen after each level
- Star rating animation
- Achievement popup
- Game over screen
- Between-level transition screen

### Task 28: Audio system
**Files:** `client/src/game/audio/AudioManager.js`
- Web Audio API procedural sounds (no external files)
- Click, success chime, fail buzz, background music (simple loop), truck engine, victory fanfare, achievement jingle
- Volume control slider

### Task 29: Achievements system
**Files:** `client/src/game/achievements.js`
- Perfect Inspector (100% accuracy in any level)
- Fast Inspector (complete level in under 30s)
- Milk Master (complete level 1 with 3 stars)
- Factory Expert (complete level 2 with 3 stars)
- Packaging Pro (complete level 3 with 3 stars)
- Delivery Hero (complete all levels)
- 100% Accuracy (entire game with no wrong clicks)
- Check on level complete, show popup, save to profile

---

## Phase 5: Integration & Polish

### Task 30: Game page integration
**Files:** `client/src/pages/GamePage.jsx`
- Page with game instructions, level select, and embedded Phaser game
- Start button launches full Phaser game
- Score auto-submitted to API on game complete
- Requires auth to submit scores

### Task 31: Dark/light mode
**Files:** `client/src/context/ThemeContext.jsx`
- ThemeContext with toggle
- Persist to localStorage
- Apply `dark` class to HTML element
- All components respond to dark mode

### Task 32: Responsive polish
**Files:** All page components
- Mobile hamburger menu
- Responsive grids (1 col mobile, 2 tablet, 3 desktop)
- Game scales to viewport
- Touch controls for game
- Test all pages at 375px, 768px, 1280px

### Task 33: Animations polish
**Files:** Various components
- Page transitions (Framer Motion AnimatePresence)
- Scroll-triggered reveal animations
- Button hover/click animations
- Loading skeletons
- Confetti on achievement
- Progress bar animations

### Task 34: Final integration test
- Full flow: register → login → browse products → play game → submit score → view leaderboard → check profile → admin dashboard
- All API endpoints working
- Game saves progress
- Dark/light mode works everywhere

---

## File Structure (final)

```
qumshtorja-vita/
├── package.json              # Root: workspaces + scripts
├── .env.example
├── .gitignore
├── client/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── context/
│       │   ├── AuthContext.jsx
│       │   └── ThemeContext.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Footer.jsx
│       │   ├── Hero.jsx
│       │   ├── ProductCard.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── admin/
│       │       └── ProductManager.jsx
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── About.jsx
│       │   ├── Products.jsx
│       │   ├── Recipes.jsx
│       │   ├── Nutrition.jsx
│       │   ├── Contact.jsx
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Profile.jsx
│       │   ├── Leaderboard.jsx
│       │   ├── AdminDashboard.jsx
│       │   └── GamePage.jsx
│       └── game/
│           ├── Game.jsx
│           ├── config.js
│           ├── GameState.js
│           ├── achievements.js
│           ├── audio/
│           │   └── AudioManager.js
│           ├── scenes/
│           │   ├── BootScene.js
│           │   ├── FarmScene.js
│           │   ├── FactoryScene.js
│           │   ├── PackagingScene.js
│           │   ├── TruckScene.js
│           │   ├── DeliveryScene.js
│           │   └── UIScene.js
│           └── components/
│               └── HUD.js
└── server/
    ├── package.json
    ├── index.js
    ├── config/
    │   └── db.js
    ├── middleware/
    │   └── auth.js
    ├── models/
    │   ├── User.js
    │   ├── Product.js
    │   └── Score.js
    └── routes/
        ├── auth.js
        ├── products.js
        ├── scores.js
        └── admin.js
```
