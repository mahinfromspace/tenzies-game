# Tenzies Game

A simple Tenzies dice game built with React and Vite. The goal is to roll until all dice show the same number. Players can hold dice between rolls and start a new game after winning.

## Overview

This project was built as a small React practice project. It focuses on state management, component structure, conditional rendering, user interaction, and basic accessibility.

## Features

- Roll 10 dice
- Hold and unhold individual dice
- Detect winning state automatically
- Show confetti when the game is won
- Start a new game after winning
- Responsive layout for desktop and mobile
- Accessible dice buttons with `aria-pressed` and descriptive labels

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- react-confetti

## What I Practiced

- React state with `useState`
- Side effects with `useEffect`
- Component props
- Mapping arrays into UI elements
- Conditional rendering
- Keyboard focus after winning
- Responsive CSS layout

## Project Structure

```text
src/
  App.jsx
  Die.jsx
  index.css
  main.jsx
  assets/
```

## Run Locally

Clone the project and install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

This is a learning project, so the design is intentionally simple and close to the original Tenzies project style. The code has been cleaned for readability and GitHub presentation.
