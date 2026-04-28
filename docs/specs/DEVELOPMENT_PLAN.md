# DEVELOPMENT PLAN: Calcu v8

## 1. ARCHITECTURE OVERVIEW

**Components:**
- **Frontend (React 18, TypeScript, Vite):**  
  - Responsive, accessible calculator SPA supporting addition and subtraction of two operands (integers/decimals).
  - No backend, no database, no persistent storage.
  - Deployed as a static site (Netlify, Nginx for local Docker orchestration).

**Folder Structure:**
```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Calculator.tsx
│   │   │   ├── Display.tsx
│   │   │   └── Keypad.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── hooks/
│   │   │   └── useCalculator.ts
│   │   ├── utils/
│   │   │   └── arithmetic.ts
│   │   └── styles/
│   │       └── calculator.css
│   ├── public/
│   │   └── index.html
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── nginx/
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── run.sh
├── README.md
└── docs/
    └── architecture.md
```

**Key Models/Logic:**
- Calculator state: current value, previous value, operation, input buffer, error.
- Arithmetic logic: addition, subtraction, decimal precision, input validation.
- Accessibility: ARIA labels, keyboard navigation, color contrast.

**No backend, no DB, no shared/ folder required.**

---

## 2. ACCEPTANCE CRITERIA

1. **Functional:**  
   - Users can perform addition and subtraction with two operands (integers/decimals), including negative numbers and zero.
   - The calculator UI is responsive (320px–1920px), accessible (WCAG 2.1 A, contrast ≥ 4.5:1, ARIA, keyboard navigation), and displays results in real time.
   - Only one decimal point per operand is allowed; results are rounded to max 10 decimals.
   - 'C' button resets calculator state; '=' computes result.
2. **Performance:**  
   - All operations complete and update the display in <500ms (measured with Lighthouse).
   - Initial page load <2s on 3G (Lighthouse).
3. **Deployment:**  
   - The app is deployed as a static site (via Docker Compose: Nginx serves built frontend).
   - `./run.sh` builds and starts all containers; app is accessible at `http://localhost` and passes healthcheck.
   - Google Analytics snippet is present in `index.html`.

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)

- **Role:** role-fe (frontend_developer)
- **Role:** role-devops (devops_support)

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — Calculator state, arithmetic logic, and shared utilities

**Goal:**  
Implement all foundational logic and types for the calculator, including arithmetic operations (add, subtract), state management hook, and utility functions for input validation and decimal precision. These will be imported by all UI components.

**Files to create:**
- frontend/src/hooks/useCalculator.ts (create) — React hook for calculator state and logic (operand input, operation, result, clear, equals, error handling, keyboard support).
- frontend/src/utils/arithmetic.ts (create) — Utility functions for addition, subtraction, decimal rounding, and input validation (single decimal, negative numbers, etc.).

**Dependencies:** None

**Validation:**  
- Import `useCalculator` in a test component and verify state transitions and arithmetic logic for all edge cases (integers, decimals, negatives, zero, clear, chaining).
- Run `npm run type-check` in `frontend/` to ensure strict typing.

**Role:** role-fe (frontend_developer)

---

### ITEM 2: Frontend UI — Calculator components and styling

**Goal:**  
Build the complete calculator UI using React components, ensuring accessibility, responsiveness, and correct integration with the calculator logic from Item 1.

**Files to create:**
- frontend/src/components/Calculator.tsx (create) — Main calculator container, manages layout and passes props to Display and Keypad.
- frontend/src/components/Display.tsx (create) — Shows current input/result, handles ARIA attributes and contrast.
- frontend/src/components/Keypad.tsx (create) — Renders numeric, decimal, operation, equals, and clear buttons; handles keyboard and click events.
- frontend/src/styles/calculator.css (create) — Responsive and accessible styles for calculator layout, buttons, and display.
- frontend/src/App.tsx (create) — App root, renders Calculator component.
- frontend/src/main.tsx (create) — React entry point, renders App.
- frontend/public/index.html (create) — HTML entry, includes Google Analytics snippet and meta tags for accessibility.

**Dependencies:** Item 1

**Validation:**  
- Run `npm run dev` and verify:
  - All UI elements render and respond to mouse and keyboard.
  - Calculator is usable on mobile and desktop (resize browser).
  - Contrast and font size meet WCAG 2.1 AA.
  - Google Analytics snippet is present in page source.
- Run Lighthouse audit: performance >90, accessibility >90.

**Role:** role-fe (frontend_developer)

---

### ITEM 3: Frontend Build & Containerization

**Goal:**  
Provide all configuration and scripts to build, type-check, and containerize the frontend app for static hosting. Ensure the build is optimized and ready for Nginx serving.

**Files to create:**
- frontend/Dockerfile (create) — Multi-stage build: installs deps, builds static assets, final stage serves with Nginx (EXPOSE 5173 for dev, but production via Nginx).
- frontend/package.json (create) — All dependencies (React, Vite, TypeScript), scripts (dev, build, preview, lint).
- frontend/tsconfig.json (create) — TypeScript config (strict mode, JSX).
- frontend/vite.config.ts (create) — Vite config for static build, public path, and env vars.

**Dependencies:** Item 2

**Validation:**  
- Run `docker build -t calcu-frontend ./frontend` and `docker run -p 5173:80 calcu-frontend` — app is accessible and functional.
- Run `npm run build` — build completes with no errors, outputs optimized static files.

**Role:** role-fe (frontend_developer)

---

### ITEM 4: Nginx Static Hosting

**Goal:**  
Configure Nginx to serve the built frontend as a static site, with proper routing and healthcheck endpoint for Docker Compose orchestration.

**Files to create:**
- nginx/Dockerfile (create) — Nginx image serving `/usr/share/nginx/html` (built frontend), EXPOSE 80.
- nginx/nginx.conf (create) — Nginx config: serves static files, fallback to `index.html` for SPA routing, `/health` endpoint returns 200.

**Dependencies:** Item 3

**Validation:**  
- Build and run Nginx container with built frontend; access `http://localhost` and verify app loads and `/health` returns 200.
- Confirm SPA routing works (refresh on any route).

**Role:** role-devops (devops_support)

---

### ITEM 5: Infrastructure & Deployment

**Goal:**  
Provide all orchestration, environment, and documentation files for local and production deployment. Ensure zero manual steps: `./run.sh` builds and starts all containers, waits for health, and prints access URL.

**Files to create:**
- docker-compose.yml (create) — Orchestrates frontend build, Nginx static hosting; healthchecks; depends_on with service_healthy.
- .env.example (create) — Documents all environment variables (none required for frontend-only, but include placeholder for future API URL, Google Analytics ID, etc.).
- .gitignore (create) — Excludes node_modules, dist, .env, logs.
- .dockerignore (create) — Excludes node_modules, .git, dist, logs.
- run.sh (create) — Checks Docker, builds images, starts containers, waits for health, prints app URL.
- README.md (create) — Setup, build, run, and deployment instructions; accessibility and performance notes.
- docs/architecture.md (create) — System/component diagram, accessibility and performance rationale.

**Dependencies:** All previous items

**Validation:**  
- Clone repo, run `./run.sh`, wait for 'App ready at http://localhost', open in browser, verify full functionality and health.
- Confirm no manual steps required.

**Role:** role-devops (devops_support)

---