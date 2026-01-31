# SkillSprout - Skill Tree Progress Tracker

A gamified learning progress tracker that visualizes your learning journey as a growing skill tree.

## Features

- 🌱 **Plant Skill Seeds** - Create learning goals with target hours
- 📝 **Log Study Sessions** - Track your study time
- 🌳 **Visual Skill Trees** - Watch your skills grow from seed to flourishing tree
- 🎉 **Milestone Unlocks** - Unlock achievements as you progress
- 💾 **Local Storage** - All data saved in your browser (no backend needed!)
- 📊 **Progress Tracking** - See your progress percentage and hours studied

## Tech Stack

- **SvelteKit** - Frontend framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **LocalStorage** - Browser-based data storage (no backend required!)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

### 3. Use the App!

1. **Register/Login** - Enter your email (password optional for demo)
2. **Plant a Skill** - Click "Plant New Skill" and enter:
   - Skill name (e.g., "React Development")
   - Target hours (e.g., 40)
3. **Log Sessions** - Click "Log Session" and enter:
   - Select skill
   - Enter duration in minutes
   - Optional notes
4. **Watch Your Tree Grow!** 🌳

## How It Works

- **No Backend Required** - Everything is stored in your browser's localStorage
- **Data Persists** - Your goals and sessions are saved locally
- **Simple Auth** - Just enter your email to get started
- **Works Offline** - No internet connection needed after initial load

## Project Structure

```
skillsprout/
├── src/
│   ├── lib/
│   │   ├── components/      # Svelte components
│   │   ├── stores/          # Svelte stores (auth)
│   │   ├── utils/           # Utility functions
│   │   └── storage.ts       # LocalStorage helper
│   ├── routes/
│   │   └── +page.svelte     # Main app page
│   └── app.css              # Global styles
├── package.json
└── README.md
```

## Milestones

Your skill tree grows through these milestones:

- **0 min** - Seed Planted
- **30 min** - First Sprout
- **60 min** - First Branch Sprouted
- **180 min** - Core Concepts Unlocked
- **600 min** - Growing Tree
- **1200 min** - Flourishing Tree

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Data Storage

All data is stored in browser localStorage:
- `skillsprout_user` - Current user info
- `skillsprout_goals` - All learning goals
- `skillsprout_sessions` - All study sessions

**Note:** Data is stored locally in your browser. Clearing browser data will delete your progress.

## License

MIT

---

Built for Hackathon 2024 🌱✨
