# Complete Implementation Plan: SkillSprout - Skill Tree Progress Tracker

## 🎯 Tech Stack (Confirmed)

**Frontend:**
- **SvelteKit** - Modern reactive framework
- **Tailwind CSS** - Utility-first styling
- **TypeScript** (optional) - Type safety

**Backend/Database:**
- **PocketBase** - Backend-as-a-Service
  - Collections: `learning_goals`, `study_sessions`
  - Built-in **User Authentication** (email/password)
  - Real-time updates
  - User-specific data isolation

**Storage Alternative (If PocketBase setup is slow):**
- **Local Storage** - Browser-based persistence (fallback option)

---

## ⏱️ Time Breakdown (3 Hours Total)

| Phase | Time | Priority | Status |
|-------|------|----------|--------|
| 1. Project Setup & Foundation | 30 min | Critical | ⬜ |
| 2. Authentication Setup | 20 min | Critical | ⬜ |
| 3. Data Model & Core Logic | 45 min | Critical | ⬜ |
| 4. UI Components & Layout | 60 min | Critical | ⬜ |
| 5. Visual Design System | 30 min | High | ⬜ |
| 6. Testing & Polish | 30 min | High | ⬜ |
| 7. Demo Preparation | 15 min | Medium | ⬜ |
| **Total** | **3 hours** | | |

---

## 📋 Phase 1: Project Setup and Foundation (30 minutes)

### Tasks Checklist

- [ ] **Initialize SvelteKit Project**
  ```bash
  npm create svelte@latest skillsprout
  # Choose: SvelteKit, TypeScript (optional), Tailwind CSS
  cd skillsprout
  npm install
  ```

- [ ] **Install Dependencies**
  ```bash
  # Tailwind CSS (if not included)
  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p
  
  # PocketBase SDK
  npm install pocketbase
  
  # OR use local storage (no install needed)
  ```

- [ ] **Project Structure Setup**
  ```
  src/
  ├── lib/
  │   ├── stores/
  │   │   ├── goals.js          # Svelte stores for goals
  │   │   └── sessions.js       # Svelte stores for sessions
  │   ├── utils/
  │   │   ├── growthCalculator.js  # Core gamification logic
  │   │   └── milestones.js        # Milestone definitions
  │   └── components/
  │       ├── SkillTree.svelte     # Tree visualization component
  │       ├── PlantSeedModal.svelte
  │       ├── LogSessionModal.svelte
  │       └── MilestoneNotification.svelte
  ├── routes/
  │   └── +page.svelte            # Main app page
  └── app.html
  ```

- [ ] **PocketBase Setup (or Local Storage)**
  - [ ] Create PocketBase instance (local or cloud)
  - [ ] Enable user authentication in PocketBase
  - [ ] Create collections: `learning_goals`, `study_sessions`
  - [ ] Set up user relations in collections
  - [ ] Set up PocketBase client in Svelte
  - [ ] OR configure local storage helper functions (no auth needed)

---

## 📋 Phase 2: Authentication Setup (20 minutes)

### Tasks Checklist

- [ ] **PocketBase Authentication Configuration**
  - [ ] Enable email/password authentication in PocketBase admin
  - [ ] Set up user collection permissions
  - [ ] Configure collection rules to filter by user

- [ ] **Authentication Components**
  - [ ] Create `LoginModal.svelte` component
  - [ ] Create `RegisterModal.svelte` component (optional, can use login for demo)
  - [ ] Create auth store (`lib/stores/auth.js`)

- [ ] **Authentication Logic**
  - [ ] Login function (email/password)
  - [ ] Logout function
  - [ ] Check auth state on app load
  - [ ] Protect routes (redirect to login if not authenticated)

- [ ] **Project Structure Update**
  ```
  src/
  ├── lib/
  │   ├── stores/
  │   │   ├── auth.js            # Authentication store
  │   │   ├── goals.js
  │   │   └── sessions.js
  │   └── components/
  │       ├── LoginModal.svelte   # Login component
  │       ├── RegisterModal.svelte # Register component (optional)
  │       └── ...
  ```

---

## 📋 Phase 3: Use Cases and User Flows

### Use Case 0: User Authentication (Login/Logout)

**User Story:**
> As a user, I want to log in and log out so my progress is saved securely and I can access it from any device.

**Login User Flow:**
1. User opens app → sees login screen (if not authenticated)
2. User clicks **"Login"** button or modal appears
3. Login form appears with:
   - Email input
   - Password input
   - "Login" button
   - Optional: "Register" link (if registration enabled)
4. User enters credentials and submits
5. App authenticates with PocketBase
6. On success: User is logged in, redirected to main app
7. On failure: Error message displayed
8. User's goals and sessions are loaded automatically

**Logout User Flow:**
1. User clicks **"Logout"** button (in header/navbar)
2. Confirmation dialog appears (optional)
3. User confirms logout
4. Session is cleared
5. User is redirected to login screen
6. All user data is cleared from local state

**Acceptance Criteria:**
- ✅ User can log in with email/password
- ✅ User can log out
- ✅ Login state persists across page refreshes
- ✅ Protected routes redirect to login if not authenticated
- ✅ User's data is isolated (only see own goals/sessions)
- ✅ Error messages display for invalid credentials
- ✅ Loading states during authentication

**Data Structure:**
```javascript
// User object (from PocketBase)
{
  id: "user-id",
  email: "user@example.com",
  username: "username", // optional
  created: "2024-01-15T10:00:00Z",
  updated: "2024-01-15T10:00:00Z"
}
```

---

### Use Case 1: Plant a Skill Seed (Create Learning Goal)

**User Story:**
> As a learner, I want to create a new learning goal so I can track my progress visually.

**User Flow:**
1. User opens app → sees empty state or existing trees
2. User clicks **"Plant New Skill"** button
3. Modal/form appears with:
   - Skill name input (e.g., "React Development")
   - Target hours input (e.g., 40)
4. User submits form
5. Skill seed is created and saved (PocketBase or Local Storage)
6. App displays new seed on canvas immediately

**Acceptance Criteria:**
- ✅ User can enter skill name (required, min 2 characters)
- ✅ User can enter target hours (required, > 0)
- ✅ Seed appears immediately after creation
- ✅ Data persists (PocketBase or Local Storage)
- ✅ Form validation works
- ✅ Modal can be closed/cancelled

**Data Structure:**
```javascript
{
  id: "unique-id",
  userId: "user-id", // Reference to authenticated user
  name: "React Development",
  targetHours: 40,
  createdAt: "2024-01-15T10:00:00Z",
  totalMinutesStudied: 0
}
```

---

### Use Case 2: Log a Study Session

**User Story:**
> As a learner, I want to log my study time so my skill tree grows and I can see my progress.

**User Flow:**
1. User sees their skill tree(s) on main canvas
2. User clicks on a skill tree OR clicks **"Log Session"** button
3. Session logging form appears:
   - Dropdown: Select skill (if multiple exist)
   - Input: Duration in minutes (or hours with conversion)
   - Optional: Session notes/description
4. User submits form
5. Session is saved to PocketBase or Local Storage
6. App recalculates total progress for that skill
7. Tree visualization updates automatically
8. If milestone reached: notification appears
9. Success message: "60 minutes logged! Your React seed has sprouted!"

**Acceptance Criteria:**
- ✅ User can select which skill to log session for
- ✅ User can enter duration (required, > 0)
- ✅ Session is saved correctly
- ✅ Total progress recalculates immediately
- ✅ Tree visual state updates based on new progress
- ✅ Milestone notifications appear when thresholds crossed
- ✅ User sees immediate visual feedback

**Data Structure:**
```javascript
{
  id: "unique-id",
  userId: "user-id", // Reference to authenticated user
  goalId: "goal-id-reference",
  durationMinutes: 60,
  loggedAt: "2024-01-15T14:30:00Z",
  notes: "Learned about React hooks" // optional
}
```

---

### Use Case 3: View Skill Tree Growth

**User Story:**
> As a learner, I want to see my skill tree grow visually so I stay motivated and engaged.

**User Flow:**
1. User opens app → sees all skill trees on canvas
2. Each tree displays:
   - Skill name (prominent)
   - Current milestone/achievement badge
   - Visual representation (seed/sprout/branch/tree)
   - Progress percentage with progress bar
   - Total hours studied / Target hours
3. User can click on a tree to see details:
   - Total minutes/hours studied
   - Number of sessions logged
   - Next milestone and minutes needed
   - Session history (if time allows)
4. Tree updates automatically when new sessions are logged

**Acceptance Criteria:**
- ✅ Tree visualization reflects current progress accurately
- ✅ Different visual states for different milestones (5+ states)
- ✅ Progress percentage is calculated correctly
- ✅ Visual changes are clear and rewarding
- ✅ Multiple trees can coexist on canvas
- ✅ Trees are visually distinct and organized

---

### Use Case 4: Unlock Milestones

**User Story:**
> As a learner, I want to unlock achievements when I reach milestones so I feel rewarded for consistency.

**User Flow:**
1. User logs a session that crosses a milestone threshold
2. App detects milestone achievement
3. Animation/notification appears: "🎉 Milestone Unlocked: First Branch Sprouted!"
4. Tree visual state upgrades automatically (e.g., seed → sprout → branch)
5. New milestone name is displayed on the tree
6. Notification auto-dismisses after 3-5 seconds
7. User feels sense of achievement and motivation

**Acceptance Criteria:**
- ✅ Milestones are defined at specific time thresholds
- ✅ Visual state changes when milestone is reached
- ✅ User receives clear, prominent feedback about achievement
- ✅ Milestone history is trackable (stored in goal data)
- ✅ Notification is non-intrusive but noticeable

**Milestone Definitions:**
```javascript
const MILESTONES = [
  { minutes: 0, name: "Seed Planted", visualState: 1 },
  { minutes: 30, name: "First Sprout", visualState: 2 },
  { minutes: 60, name: "First Branch Sprouted", visualState: 3 },
  { minutes: 180, name: "Core Concepts Unlocked", visualState: 4 },
  { minutes: 600, name: "Growing Tree", visualState: 5 },
  { minutes: 1200, name: "Flourishing Tree", visualState: 6 },
  // Add more based on target hours (scale dynamically)
];
```

---

## 📋 Phase 4: Data Model and Core Logic (45 minutes)

### PocketBase Collections Schema

#### Collection: `users` (Built-in PocketBase)
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | Text | Auto | - | Unique identifier |
| `email` | Email | Yes | - | User email (used for login) |
| `password` | Text | Yes | - | Hashed password |
| `username` | Text | No | - | Optional username |
| `created` | Date | Auto | now | Registration timestamp |
| `updated` | Date | Auto | now | Last update timestamp |

**Collection Rules:**
- Users can only read/update their own record
- Public registration: enabled (for demo)
- Email verification: optional (can skip for hackathon)

#### Collection: `learning_goals`
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | Text | Auto | - | Unique identifier |
| `user` | Relation | Yes | - | Reference to users collection |
| `name` | Text | Yes | - | Skill name (e.g., "React Development") |
| `target_hours` | Number | Yes | - | Target hours for completion |
| `created` | Date | Auto | now | Creation timestamp |
| `updated` | Date | Auto | now | Last update timestamp |

**Collection Rules:**
- Users can only create/read/update/delete their own goals
- Filter: `user = @request.auth.id`

#### Collection: `study_sessions`
| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `id` | Text | Auto | - | Unique identifier |
| `user` | Relation | Yes | - | Reference to users collection |
| `goal` | Relation | Yes | - | Reference to learning_goals |
| `duration_minutes` | Number | Yes | - | Session duration in minutes |
| `notes` | Text | No | - | Optional session notes |
| `created` | Date | Auto | now | Logged timestamp |

**Collection Rules:**
- Users can only create/read/update/delete their own sessions
- Filter: `user = @request.auth.id`

### Core Functions

#### 1. `calculateTreeState(goal, sessions)`

**Purpose:** Calculate current tree state based on goal and all sessions

**Input:**
- `goal`: Goal object with `targetHours`
- `sessions`: Array of session objects with `durationMinutes`

**Process:**
1. Sum all `durationMinutes` from sessions
2. Calculate progress percentage: `(totalMinutes / (targetHours * 60)) * 100`
3. Find current milestone based on total minutes
4. Find next milestone and minutes needed
5. Determine visual state number

**Output:**
```javascript
{
  goalId: "goal-id",
  totalMinutes: 120,
  totalHours: 2.0,
  progressPercentage: 5.0, // (120 / 2400) * 100
  currentMilestone: "First Branch Sprouted",
  visualState: 3, // 1=seed, 2=sprout, 3=branch, 4=tree, etc.
  nextMilestone: "Core Concepts Unlocked",
  minutesToNextMilestone: 60,
  isComplete: false
}
```

**Implementation:**
```javascript
// lib/utils/growthCalculator.js
import { MILESTONES } from './milestones.js';

export function calculateTreeState(goal, sessions) {
  const totalMinutes = sessions.reduce((sum, session) => 
    sum + session.durationMinutes, 0
  );
  
  const totalTargetMinutes = goal.targetHours * 60;
  const progressPercentage = Math.min(100, (totalMinutes / totalTargetMinutes) * 100);
  
  // Find current milestone
  let currentMilestone = MILESTONES[0];
  let visualState = 1;
  
  for (let i = MILESTONES.length - 1; i >= 0; i--) {
    if (totalMinutes >= MILESTONES[i].minutes) {
      currentMilestone = MILESTONES[i];
      visualState = MILESTONES[i].visualState;
      break;
    }
  }
  
  // Find next milestone
  const nextMilestoneIndex = MILESTONES.findIndex(m => m.minutes > totalMinutes);
  const nextMilestone = nextMilestoneIndex !== -1 
    ? MILESTONES[nextMilestoneIndex] 
    : null;
  
  const minutesToNextMilestone = nextMilestone 
    ? nextMilestone.minutes - totalMinutes 
    : 0;
  
  return {
    goalId: goal.id,
    totalMinutes,
    totalHours: totalMinutes / 60,
    progressPercentage: Math.round(progressPercentage * 10) / 10,
    currentMilestone: currentMilestone.name,
    visualState,
    nextMilestone: nextMilestone?.name || 'Complete',
    minutesToNextMilestone,
    isComplete: progressPercentage >= 100
  };
}
```

#### 2. `getVisualElements(visualState)`

**Purpose:** Return array of visual components to render based on visual state

**Input:** `visualState` (number 1-6+)

**Output:** Array of component descriptors

**Implementation:**
```javascript
// lib/utils/visualElements.js
export function getVisualElements(visualState) {
  const elements = [];
  
  // Always show seed (base)
  elements.push({ type: 'seed', position: 'center' });
  
  if (visualState >= 2) {
    elements.push({ type: 'trunk', height: 'short' });
  }
  
  if (visualState >= 3) {
    elements.push({ type: 'branch', direction: 'left', position: 'mid' });
    elements.push({ type: 'leaf', position: 'branch-left' });
  }
  
  if (visualState >= 4) {
    elements.push({ type: 'branch', direction: 'right', position: 'mid' });
    elements.push({ type: 'leaf', position: 'branch-right' });
  }
  
  if (visualState >= 5) {
    elements.push({ type: 'trunk', height: 'tall' });
    elements.push({ type: 'branch', direction: 'left', position: 'top' });
    elements.push({ type: 'branch', direction: 'right', position: 'top' });
    elements.push({ type: 'leaf', position: 'top-left' });
    elements.push({ type: 'leaf', position: 'top-right' });
  }
  
  if (visualState >= 6) {
    // Add more complexity
    elements.push({ type: 'leaf', position: 'extra-1' });
    elements.push({ type: 'leaf', position: 'extra-2' });
  }
  
  return elements;
}
```

#### 3. `checkMilestoneUnlock(previousState, currentState)`

**Purpose:** Detect if a new milestone was just unlocked

**Input:**
- `previousState`: Previous tree state object
- `currentState`: Current tree state object

**Output:** Milestone object if unlocked, null otherwise

**Implementation:**
```javascript
// lib/utils/milestoneChecker.js
export function checkMilestoneUnlock(previousState, currentState) {
  if (currentState.visualState > previousState.visualState) {
    return {
      name: currentState.currentMilestone,
      visualState: currentState.visualState,
      unlocked: true
    };
  }
  return null;
}
```

---

## 📋 Phase 5: UI Components and Layout (60 minutes)

### Component Architecture

#### 1. Main Page (`src/routes/+page.svelte`)

**Structure:**
```svelte
<script>
  // Imports
  import { onMount } from 'svelte';
  import { authStore } from '$lib/stores/auth.js';
  import SkillTree from '$lib/components/SkillTree.svelte';
  import PlantSeedModal from '$lib/components/PlantSeedModal.svelte';
  import LogSessionModal from '$lib/components/LogSessionModal.svelte';
  import LoginModal from '$lib/components/LoginModal.svelte';
  
  // State
  let goals = [];
  let sessions = [];
  let showPlantModal = false;
  let showLogModal = false;
  let showLoginModal = false;
  let selectedGoal = null;
  
  // Auth state
  $: isAuthenticated = $authStore.user !== null;
  $: currentUser = $authStore.user;
  
  // Load data on mount (only if authenticated)
  onMount(async () => {
    if ($authStore.user) {
      await loadGoals();
      await loadSessions();
    } else {
      showLoginModal = true;
    }
  });
  
  // Handle logout
  async function handleLogout() {
    await $authStore.logout();
    goals = [];
    sessions = [];
    showLoginModal = true;
  }
</script>

{#if !isAuthenticated}
  <!-- Login Screen -->
  <main class="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
    <div class="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
      <h1 class="text-4xl font-bold text-gray-800 mb-2 text-center">SkillSprout</h1>
      <p class="text-gray-600 text-center mb-6">Grow your skills, one session at a time</p>
      <LoginModal 
        on:success={() => {
          showLoginModal = false;
          loadGoals();
          loadSessions();
        }}
      />
    </div>
  </main>
{:else}
  <!-- Main App -->
  <main class="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-8">
    <!-- Header with Logout -->
    <header class="mb-8 flex justify-between items-center">
      <div>
        <h1 class="text-4xl font-bold text-gray-800">SkillSprout</h1>
        <p class="text-gray-600">Grow your skills, one session at a time</p>
      </div>
      <div class="flex items-center gap-4">
        <span class="text-sm text-gray-600">Welcome, {currentUser?.email}</span>
        <button 
          on:click={handleLogout}
          class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>
    </header>
  
  <!-- Action Buttons -->
  <div class="mb-6 flex gap-4">
    <button 
      on:click={() => showPlantModal = true}
      class="btn-primary"
    >
      🌱 Plant New Skill
    </button>
    <button 
      on:click={() => showLogModal = true}
      class="btn-secondary"
      disabled={goals.length === 0}
    >
      📝 Log Session
    </button>
  </div>
  
  <!-- Canvas: Skill Trees -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each goals as goal (goal.id)}
      {@const treeState = calculateTreeState(goal, sessions.filter(s => s.goalId === goal.id))}
      <SkillTree {goal} {treeState} />
    {/each}
  </div>
  
  <!-- Empty State -->
  {#if goals.length === 0}
    <div class="text-center py-16">
      <p class="text-gray-500 text-lg mb-4">No skills planted yet</p>
      <button on:click={() => showPlantModal = true} class="btn-primary">
        Plant Your First Skill Seed
      </button>
    </div>
  {/if}
  
  <!-- Modals -->
  {#if showPlantModal}
    <PlantSeedModal 
      on:close={() => showPlantModal = false}
      on:created={handleGoalCreated}
    />
  {/if}
  
  {#if showLogModal}
    <LogSessionModal 
      {goals}
      on:close={() => showLogModal = false}
      on:logged={handleSessionLogged}
    />
  {/if}
</main>
```

#### 2. Skill Tree Component (`src/lib/components/SkillTree.svelte`)

**Props:**
- `goal`: Goal object
- `treeState`: Calculated tree state object

**Visual States:**
- State 1: Seed (circle)
- State 2: Sprout (circle + short trunk)
- State 3: Branch (sprout + one branch + leaf)
- State 4: Tree (multiple branches)
- State 5+: Complex tree

**Implementation Structure:**
```svelte
<script>
  export let goal;
  export let treeState;
  
  // Visual rendering based on treeState.visualState
</script>

<div class="skill-tree-card bg-white rounded-lg shadow-lg p-6">
  <!-- Skill Name -->
  <h3 class="text-xl font-semibold mb-4">{goal.name}</h3>
  
  <!-- Tree Visualization -->
  <div class="tree-container flex justify-center items-end h-48 mb-4">
    {#if treeState.visualState === 1}
      <!-- Seed -->
      <div class="seed bg-green-400 rounded-full h-12 w-12"></div>
    {:else if treeState.visualState === 2}
      <!-- Sprout -->
      <div class="flex flex-col items-center">
        <div class="seed bg-green-500 rounded-full h-12 w-12"></div>
        <div class="trunk bg-amber-800 w-2 h-8"></div>
      </div>
    {:else if treeState.visualState >= 3}
      <!-- Branch and beyond -->
      <!-- More complex tree structure -->
    {/if}
  </div>
  
  <!-- Progress Info -->
  <div class="progress-info">
    <div class="flex justify-between mb-2">
      <span class="text-sm text-gray-600">Progress</span>
      <span class="text-sm font-semibold">{treeState.progressPercentage}%</span>
    </div>
    <div class="progress-bar bg-gray-200 rounded-full h-2">
      <div 
        class="progress-fill bg-green-500 h-2 rounded-full transition-all"
        style="width: {treeState.progressPercentage}%"
      ></div>
    </div>
    <p class="text-xs text-gray-500 mt-2">
      {treeState.totalHours.toFixed(1)}h / {goal.targetHours}h
    </p>
    <p class="text-sm text-green-600 font-medium mt-2">
      ✨ {treeState.currentMilestone}
    </p>
  </div>
</div>
```

#### 3. Login Modal (`src/lib/components/LoginModal.svelte`)

**Features:**
- Email input
- Password input
- Login button
- Register link/button (optional)
- Form validation
- Error message display
- Loading state during authentication
- Success event dispatch

**Implementation Structure:**
```svelte
<script>
  import { authStore } from '$lib/stores/auth.js';
  
  let email = '';
  let password = '';
  let error = '';
  let loading = false;
  
  async function handleLogin() {
    error = '';
    loading = true;
    try {
      await $authStore.login(email, password);
      dispatch('success');
    } catch (e) {
      error = e.message || 'Login failed';
    } finally {
      loading = false;
    }
  }
</script>

<form on:submit|preventDefault={handleLogin}>
  <input type="email" bind:value={email} placeholder="Email" required />
  <input type="password" bind:value={password} placeholder="Password" required />
  {#if error}
    <p class="error">{error}</p>
  {/if}
  <button type="submit" disabled={loading}>
    {loading ? 'Logging in...' : 'Login'}
  </button>
</form>
```

#### 4. Register Modal (`src/lib/components/RegisterModal.svelte`) - Optional

**Features:**
- Email input
- Password input
- Confirm password input
- Register button
- Form validation
- Auto-login after registration
- Error message display

#### 5. Plant Seed Modal (`src/lib/components/PlantSeedModal.svelte`)

**Features:**
- Skill name input
- Target hours input
- Form validation
- Submit handler (includes user ID)
- Close/cancel button

#### 6. Log Session Modal (`src/lib/components/LogSessionModal.svelte`)

**Features:**
- Skill selection dropdown
- Duration input (minutes)
- Optional notes textarea
- Form validation
- Submit handler (includes user ID)

#### 7. Milestone Notification (`src/lib/components/MilestoneNotification.svelte`)

**Features:**
- Animated appearance
- Milestone name display
- Auto-dismiss after 3-5 seconds
- Manual dismiss option

---

## 📋 Phase 6: Visual Design System (30 minutes)

### Color Palette

| Element | Color | Tailwind Class |
|---------|-------|----------------|
| Seed | Light Green | `bg-green-400` |
| Sprout | Medium Green | `bg-green-500` |
| Branch/Leaves | Dark Green | `bg-green-600` |
| Trunk | Brown | `bg-amber-800` |
| Background | Gradient | `bg-gradient-to-br from-blue-50 to-purple-50` |
| Cards | White | `bg-white` |
| Primary Button | Blue | `bg-blue-500 hover:bg-blue-600` |
| Secondary Button | Gray | `bg-gray-500 hover:bg-gray-600` |
| Progress Bar | Green | `bg-green-500` |
| Text Primary | Dark Gray | `text-gray-800` |
| Text Secondary | Medium Gray | `text-gray-600` |

### Typography

- **Title:** `text-4xl font-bold`
- **Skill Names:** `text-xl font-semibold`
- **Milestones:** `text-sm font-medium text-green-600`
- **Progress:** `text-sm font-semibold`
- **Body Text:** `text-base text-gray-600`

### Visual State Specifications

**State 1 - Seed:**
```
[Green Circle - 48px] 
Label: "Seed"
```

**State 2 - Sprout:**
```
[Green Circle - 48px]
    |
[Brown Trunk - 32px height, 8px width]
Label: "Sprout"
```

**State 3 - Branch:**
```
[Green Circle - 48px]
    |
[Brown Trunk - 32px]
    |
[Horizontal Branch Left] [Leaf Icon]
Label: "First Branch"
```

**State 4 - Tree:**
```
[Green Circle]
    |
[Taller Trunk]
    |
[Branch Left] [Branch Right]
[Leaf] [Leaf] [Leaf] [Leaf]
Label: "Growing Tree"
```

**State 5+ - Complex Tree:**
```
[Multiple branches, more leaves, taller trunk]
Label: "Flourishing Tree"
```

### Spacing and Layout

- **Card Padding:** `p-6`
- **Grid Gap:** `gap-6`
- **Button Spacing:** `gap-4`
- **Tree Container Height:** `h-48` (192px)
- **Progress Bar Height:** `h-2`

---

## 📋 Phase 7: User Journey for Demo (15 minutes)

### Demo Script (3-4 minutes)

#### Scene 1: Introduction & Login (30 seconds)
**Action:** Show login screen
**Script:**
> "I built SkillSprout, a gamified learning progress tracker with user authentication. Users log in to access their personal skill trees. Instead of boring progress bars, users grow visual skill trees. Every study session makes your tree grow, creating a powerful visual reward system."
> 
> *[Login with demo credentials]*
> 
> "Once logged in, users see their personalized dashboard."

#### Scene 2: Plant a Seed (1 minute)
**Action:** Click "Plant New Skill", enter "React Development", 40 hours
**Script:**
> "When you create a learning goal, you plant a skill seed. This seed represents the beginning of your journey. Let me plant a React Development goal with a target of 40 hours."
> 
> *[After planting]*
> 
> "See? The seed appears immediately. This is the starting point."

#### Scene 3: Log First Session (1 minute)
**Action:** Log 60 minutes session
**Script:**
> "Now let's say I studied React for 60 minutes today. Watch what happens when I log this session..."
> 
> *[Log session, tree grows]*
> 
> "The seed has sprouted! By logging just 60 minutes, we've unlocked the first visual milestone. This immediate visual feedback is what makes SkillSprout engaging."

#### Scene 4: Show Milestone Unlock (1 minute)
**Action:** Log another session to cross 180-minute milestone
**Script:**
> "As I continue studying, I unlock more milestones. Let me log another session..."
> 
> *[Log session, milestone notification appears]*
> 
> "Look! We just unlocked 'Core Concepts Unlocked' and the tree grew its first branch. This gamification keeps users motivated because they see tangible progress, not just numbers."

#### Scene 5: Summary & Logout (30 seconds)
**Action:** Show multiple trees if available, or show progress, then logout
**Script:**
> "SkillSprout turns learning into a visual journey. Every session makes your tree grow. It's simple, engaging, and encourages consistency through visual rewards. The innovation is in the concept and presentation, not complex graphics."
> 
> *[Show logout button]*
> 
> "Users can securely log out, and their progress is saved for next time."

### Demo Preparation Checklist

- [ ] Have sample data ready (pre-populate 1-2 skills with some progress)
- [ ] Practice demo script 2-3 times
- [ ] Test milestone unlocking flow
- [ ] Prepare backup plan if something breaks
- [ ] Have screenshots/video backup ready
- [ ] Test all buttons and forms work smoothly

---

## 📋 Phase 8: Testing and Polish Checklist (30 minutes)

### Functionality Tests

**Authentication Tests:**
- [ ] User can register new account
- [ ] User can log in with email/password
- [ ] User can log out
- [ ] Login state persists on page refresh
- [ ] Protected routes redirect to login when not authenticated
- [ ] Error messages display for invalid credentials
- [ ] User can only see their own goals and sessions
- [ ] Data is properly isolated per user

**Core Feature Tests:**
- [ ] Can create new skill goal (when logged in)
- [ ] Can log study session (when logged in)
- [ ] Tree visualization updates correctly
- [ ] Milestones unlock at correct thresholds
- [ ] Progress percentage is accurate
- [ ] Data persists (PocketBase or Local Storage)
- [ ] Multiple skills can coexist
- [ ] Form validation works
- [ ] Modals open/close properly
- [ ] Milestone notifications appear and dismiss

### Visual Tests

- [ ] All tree states render correctly (1-6+)
- [ ] Milestone notifications are visible
- [ ] UI is clean and uncluttered
- [ ] Colors are consistent
- [ ] Progress bars animate smoothly
- [ ] Cards have proper shadows/spacing
- [ ] Buttons have hover states
- [ ] Responsive on different screen sizes (if time)

### Edge Cases

**Authentication Edge Cases:**
- [ ] Login with invalid email format handled
- [ ] Login with wrong password handled
- [ ] Session expiration handled
- [ ] Multiple tabs with same user handled
- [ ] Logout clears all user data

**Core Feature Edge Cases:**
- [ ] Empty state displays correctly
- [ ] Zero sessions handled properly
- [ ] Progress > 100% handled (capped at 100%)
- [ ] Very large target hours handled
- [ ] Very small target hours handled
- [ ] Invalid form inputs handled
- [ ] Network errors handled (if using PocketBase)
- [ ] User tries to access data after logout

### Performance

- [ ] App loads quickly
- [ ] Tree calculations are fast
- [ ] No console errors
- [ ] Smooth transitions (if added)

---

## 🚨 Risk Mitigation Strategies

### If Running Behind Schedule:

**Priority 1 (Must Have):**
- ✅ User login/logout working
- ✅ One skill tree working perfectly
- ✅ Plant seed functionality
- ✅ Log session functionality
- ✅ At least 3 visual states (seed, sprout, branch)

**Priority 2 (Can Simplify):**
- ⚠️ Skip registration → use pre-created demo account
- ⚠️ Skip email verification → direct login
- ⚠️ Skip animations → use instant state changes
- ⚠️ Skip multiple skills → focus on one perfect tree
- ⚠️ Skip PocketBase → use local storage only (no auth needed)
- ⚠️ Simplify visuals → use basic shapes only
- ⚠️ Skip notes field → just log time

**Priority 3 (Nice to Have):**
- ❌ Skip session history view
- ❌ Skip edit/delete functionality
- ❌ Skip mobile responsiveness
- ❌ Skip advanced statistics

### If Ahead of Schedule:

**Enhancements to Add:**
1. ✅ Smooth CSS transitions for tree growth
2. ✅ More milestone states (6+)
3. ✅ Delete/edit functionality
4. ✅ Session history view
5. ✅ Mobile responsiveness
6. ✅ Export progress as image
7. ✅ Share milestone achievements

---

## ✅ Success Criteria

### Minimum Viable Product (MVP):
- ✅ User can register/login
- ✅ User can log out
- ✅ User can create a learning goal
- ✅ User can log study sessions
- ✅ Tree visualization updates based on progress
- ✅ At least 3 milestone states work correctly
- ✅ User data is isolated (only see own data)
- ✅ Demo is smooth and compelling
- ✅ App is functional end-to-end

### Stretch Goals:
- ✅ 5+ milestone states
- ✅ Multiple skills on one canvas
- ✅ Smooth animations
- ✅ Session history
- ✅ Mobile responsive

---

## 📝 Implementation Notes

### PocketBase Setup (If Using)

1. **Download PocketBase:**
   ```bash
   # Download from https://pocketbase.io/docs/
   # Or use npm: npm install -g pocketbase
   ```

2. **Start PocketBase:**
   ```bash
   ./pocketbase serve
   ```

3. **Enable Authentication:**
   - Go to http://localhost:8090/_/
   - Enable email/password authentication
   - Enable public registration (for demo)
   - Optional: Disable email verification (for faster demo)

4. **Create Collections:**
   - Go to http://localhost:8090/_/
   - Create `learning_goals` collection
     - Add `user` field (Relation to `users`)
     - Set collection rules: `user = @request.auth.id`
   - Create `study_sessions` collection
     - Add `user` field (Relation to `users`)
     - Add `goal` field (Relation to `learning_goals`)
     - Set collection rules: `user = @request.auth.id`
   - Set up relations

5. **Initialize Client:**
   ```javascript
   // lib/pocketbase.js
   import PocketBase from 'pocketbase';
   
   export const pb = new PocketBase('http://127.0.0.1:8090');
   
   // Load auth state from localStorage
   pb.authStore.loadFromCookie(document.cookie);
   ```

6. **Create Auth Store:**
   ```javascript
   // lib/stores/auth.js
   import { writable } from 'svelte/store';
   import { pb } from '$lib/pocketbase.js';
   
   function createAuthStore() {
     const { subscribe, set, update } = writable({
       user: pb.authStore.model,
       token: pb.authStore.token
     });
     
     // Listen to auth changes
     pb.authStore.onChange((token, model) => {
       set({ user: model, token });
     });
     
     return {
       subscribe,
       login: async (email, password) => {
         const authData = await pb.collection('users').authWithPassword(email, password);
         return authData;
       },
       logout: () => {
         pb.authStore.clear();
         set({ user: null, token: null });
       },
       register: async (email, password) => {
         const user = await pb.collection('users').create({
           email,
           password,
           passwordConfirm: password
         });
         // Auto-login after registration
         await pb.collection('users').authWithPassword(email, password);
         return user;
       }
     };
   }
   
   export const authStore = createAuthStore();
   ```

### Local Storage Alternative (If PocketBase is Slow)

**Note:** If using local storage, skip authentication entirely for the hackathon demo. All data will be stored locally per browser.

```javascript
// lib/storage.js
export const storage = {
  getGoals() {
    const data = localStorage.getItem('skillsprout_goals');
    return data ? JSON.parse(data) : [];
  },
  
  saveGoal(goal) {
    const goals = this.getGoals();
    goals.push({ ...goal, id: Date.now().toString() });
    localStorage.setItem('skillsprout_goals', JSON.stringify(goals));
    return goal;
  },
  
  getSessions() {
    const data = localStorage.getItem('skillsprout_sessions');
    return data ? JSON.parse(data) : [];
  },
  
  saveSession(session) {
    const sessions = this.getSessions();
    sessions.push({ ...session, id: Date.now().toString() });
    localStorage.setItem('skillsprout_sessions', JSON.stringify(sessions));
    return session;
  }
};
```

### Authentication Quick Setup (Demo Account)

For faster demo setup, create a test account before the hackathon:

1. **Pre-create Demo Account:**
   ```bash
   # In PocketBase admin or via API
   Email: demo@skillsprout.com
   Password: demo123
   ```

2. **Use in Demo:**
   - Pre-fill login form with demo credentials
   - Or use "Quick Login" button for demo
   - Mention: "Users can register their own accounts"

---

## 🎯 Final Checklist Before Demo

**Authentication:**
- [ ] Login works with demo account
- [ ] Logout works correctly
- [ ] User data loads after login
- [ ] Protected routes work

**Core Features:**
- [ ] All core features working
- [ ] Demo script practiced (including login)
- [ ] Sample data prepared (for demo account)
- [ ] No console errors
- [ ] UI looks polished
- [ ] Milestone unlocking tested
- [ ] Backup plan ready

**Demo Preparation:**
- [ ] Demo account credentials ready
- [ ] Login flow tested
- [ ] Time remaining: ___ minutes

---

**Good luck with your hackathon! 🌱✨**

