# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Start PocketBase

1. Download PocketBase from https://pocketbase.io/docs/
2. Extract and run:
   ```bash
   ./pocketbase serve
   ```
3. Open http://127.0.0.1:8090/_/ and create admin account

### Step 2: Configure PocketBase

**Quick Setup:**
1. Enable Email/Password auth in Settings
2. Create collections: `learning_goals` and `study_sessions`
3. See `POCKETBASE_SETUP.md` for detailed instructions

**Or use the admin panel:**
- Go to Collections → New collection
- Follow the setup guide in `POCKETBASE_SETUP.md`

### Step 3: Start the App

```bash
cd skillsprout
npm install
npm run dev
```

App runs at: **http://localhost:5173**

### Step 4: Use the App

1. **Register/Login** - Create an account or login
2. **Plant a Skill** - Click "Plant New Skill" and enter:
   - Skill name (e.g., "React Development")
   - Target hours (e.g., 40)
3. **Log Sessions** - Click "Log Session" and enter:
   - Select skill
   - Enter duration in minutes
   - Optional notes
4. **Watch Your Tree Grow!** 🌳

## 🎯 Demo Flow

1. Login with demo account (or register new)
2. Plant "React Development" with 40 hours target
3. Log a 60-minute session
4. See the seed sprout! 🌱
5. Log more sessions to unlock milestones

## 📋 Checklist

- [ ] PocketBase running on port 8090
- [ ] Collections created (`learning_goals`, `study_sessions`)
- [ ] Auth enabled in PocketBase
- [ ] App running on port 5173
- [ ] Can register/login
- [ ] Can plant skills
- [ ] Can log sessions
- [ ] Trees are growing! 🌳

## 🐛 Troubleshooting

**Port 8090 in use?**
- Stop other services or change PocketBase port

**Can't connect to PocketBase?**
- Make sure PocketBase is running
- Check URL in `src/lib/pocketbase.ts`

**Build errors?**
- Run `npm install` again
- Check Node.js version (18+)

**Collections not working?**
- Verify collection names match exactly
- Check collection rules are set

---

**Ready to demo! Good luck! 🍀**

