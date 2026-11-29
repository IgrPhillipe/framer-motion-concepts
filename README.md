# Framer Motion Concepts

Study project for learning Framer Motion in React. Each core concept lives in its own small demo component, from basic animations to scroll-linked effects.

## Features
- Basics of motion: toggling an element in and out with `AnimatePresence` and exit animations
- Gestures: hover and tap animations with `whileHover` and `whileTap`
- Animation controls: starting variant animations imperatively with `useAnimationControls`
- View-based animations: `whileInView` and `useInView`
- Scroll animations: a scroll progress bar built with `useScroll`, `useSpring` and `useTransform`

## Tech Stack
- **Frontend:** React 18, Framer Motion 11, React Router 6, Tailwind CSS 3
- **Tooling:** Vite 5, TypeScript, ESLint, Yarn

## Getting Started

### Prerequisites
- Node.js, Yarn

### Installation
```bash
git clone git@github.com:IgrPhillipe/framer-motion-concepts.git
cd framer-motion-concepts
yarn install
```

### Running
```bash
yarn dev
```

The home page renders one demo at a time; switch demos by uncommenting the component you want in `src/pages/Home/Home.tsx`.

Other scripts:
- `yarn build` / `yarn preview`: type-check, build for production and serve the build
- `yarn lint`: run ESLint

## Project Structure
```text
src/
  components/   One folder per concept demo, plus the main layout
  pages/        Home page that renders the active demo
  routes/       React Router setup
```

## Context
Personal study project from February 2024, focused on practicing Framer Motion concepts.
