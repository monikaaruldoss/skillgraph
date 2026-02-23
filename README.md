# SkillGraph – Career Path Prediction Engine

AI-powered career analysis tool built with React + Vite.

---

## Quick Setup

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- An [Anthropic API key](https://console.anthropic.com/)

### 2. Install dependencies
```bash
npm install
```

### 3. Add your API key
Open `src/App.jsx` and replace line 5:
```js
const ANTHROPIC_API_KEY = "sk-ant-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX";
```
with your actual key from https://console.anthropic.com/

### 4. Run the app
```bash
npm run dev
```
Then open **http://localhost:5173** in your browser.

---

## Project Structure
```
skillgraph/
├── index.html          ← HTML entry point
├── vite.config.js      ← Vite configuration
├── package.json        ← Dependencies
└── src/
    ├── main.jsx        ← React root mount
    └── App.jsx         ← Full application (edit API key here)
```

---

## ⚠️ Security Note
This app calls the Anthropic API directly from the browser for development convenience.
**Do not deploy this publicly** with your API key hardcoded — use a backend proxy instead.

---

## Features
- 5-section student profile form
- AI-powered career path prediction (3 matched paths with % score)
- Skill gap analysis (6 gaps with urgency ratings)
- Personalized 6-month learning roadmap with free resources
