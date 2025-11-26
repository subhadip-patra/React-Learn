## Purpose
This file gives AI coding agents the minimal, actionable knowledge to be productive in this Vite + React project.

### Quick start (commands)
- **Dev (HMR)**: `npm run dev` (runs `vite`).
- **Build**: `npm run build` (runs `vite build`).
- **Preview production build**: `npm run preview`.
- **Lint**: `npm run lint` (uses `eslint` with rules from `eslint.config.js`).

### Big picture
- Project is a small client-side React app scaffolded with Vite. Entry is `src/main.jsx` which renders `App` inside `StrictMode`.
- No router or backend code in the repository — all data flows are local/props-driven components.
- Styling is mostly plain CSS and inline styles; there is an `src/assets` and `src/css` folder for styles.

### Key files and examples (start here)
- `src/main.jsx` — app entry, mounts `<App />`.
- `src/App.jsx` — top-level component; currently renders `College2` and shows the intended use of Context API (file `src/Contextdata.jsx` exists as a placeholder for context logic).
- `src/College.jsx` — example of props + list rendering: it expects a `college` object and maps `college.students` to `<Student />`.
  - Example pattern: `college.students.map(student => <Student student={student} />)`
- `src/Student.jsx` — simple presentational component that reads `student` props: `student.name`, `student.age`, `student.email`.
- `src/Contextdata.jsx` — currently empty; treat as the canonical place for Context providers if you add Context API logic.

### Project-specific conventions & patterns
- Components are PascalCased and stored directly in `src/` (e.g., `College.jsx`, `Student.jsx`).
- Functional components are the norm (even files named like `Classcomponent.jsx` are functional wrappers).
- Inline styles are used frequently for small components (e.g., `style={{ backgroundColor: 'lightgreen' }}`) — prefer local CSS modules only for larger or shared styles.
- Props-first design: parent composes child components and passes plain JS objects/arrays (no global state or routing yet).
- Files may include commented-out optional imports (for example `bootstrap` import in `src/main.jsx`) — don't assume runtime use of every dependency in `package.json`.

### Tooling, linters and typing
- Vite + `@vitejs/plugin-react` is configured in `vite.config.js` — HMR is available by default.
- ESLint config is in `eslint.config.js`; notable rules:
  - Uses `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`.
  - `no-unused-vars` allows names starting with an uppercase letter or underscore via `varsIgnorePattern: '^[A-Z_]'.`
- DevDeps include `@types/react` and `vite-tsconfig-paths` even though the codebase is JSX — be conservative when introducing TypeScript: a migration scaffold exists but no `tsconfig.json` yet.

### External integrations & dependencies
- Dependencies listed in `package.json` include `bootstrap`, `react-bootstrap`, and `framer-motion`. These are available but not uniformly used; check `src/main.jsx` and components before importing.
- Static HTML entry: `index.html` in project root — typical Vite app setup.

### Typical edit patterns for AI agents
- When adding new components, place them in `src/` and export default a PascalCased functional component.
- For data rendering follow `College.jsx` pattern: validate incoming prop shape (array guard) before mapping.
- If adding Context providers, implement them in `src/Contextdata.jsx` and wrap `<App />` in `main.jsx` or inside `App.jsx` as appropriate.
- Use the project's lint rules: run `npm run lint` and fix reported issues; the project intentionally permits certain unused variables patterns for React (see `eslint.config.js`).

### What not to assume
- There are no tests or CI config in the repo; do not add test assumptions without adding test scaffolding.
- Presence of typings/dev tools does not imply a TypeScript codebase; treat code as JavaScript unless a `tsconfig.json` and `.tsx` files are added.

### Where to look for follow-up changes
- Add global/shared styles to `src/assets` or `src/css/style.css`.
- Example components to mirror for new patterns: `src/College.jsx`, `src/Student.jsx`, `src/Classcomponent.jsx`.

If anything here is unclear or you'd like me to include more examples (e.g., a short checklist for adding a new component or converting a file to TypeScript), tell me what to expand. 
