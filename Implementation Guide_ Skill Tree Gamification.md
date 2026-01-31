# Implementation Guide: Skill Tree Gamification

This guide details how to implement the **"Skill Tree"** concept using the existing **Svelte + PocketBase** stack without adding significant development time. The innovation is achieved through clever use of the frontend logic.

## I. Data Model Refinement (No Backend Changes Needed)

The existing PocketBase data model is sufficient. The gamification logic is handled entirely on the frontend.

| Collection | Field Name | Purpose |
| :--- | :--- | :--- |
| `learning_goals` | `target_hours` | Defines the total XP needed for the tree to "fully mature." |
| `study_sessions` | `duration_minutes` | Defines the XP earned per session. |

## II. Frontend Logic: The Gamification Engine

The core of the innovation is a single function on the frontend that calculates the user's progress and determines the visual state of the Skill Tree.

### 1. The `calculateGrowth()` Function

This function will run every time the goal data is loaded or a new session is logged.

\`\`\`javascript
// Example Svelte/JavaScript Logic
function calculateGrowth(totalMinutesStudied, targetHours) {
    const totalTargetMinutes = targetHours * 60;
    const progressPercentage = (totalMinutesStudied / totalTargetMinutes) * 100;

    // Define Milestones (in minutes)
    const milestones = [
        { minutes: 30, name: "Seed Planted" },
        { minutes: 60, name: "First Branch Sprouted" },
        { minutes: 180, name: "Core Concepts Unlocked" },
        // Add more milestones based on your target_hours
    ];

    let currentMilestone = milestones[0].name;
    let visualState = 1; // 1-5 for visual complexity

    for (const milestone of milestones) {
        if (totalMinutesStudied >= milestone.minutes) {
            currentMilestone = milestone.name;
            visualState = milestones.indexOf(milestone) + 1;
        }
    }

    return {
        percentage: Math.min(100, progressPercentage),
        milestone: currentMilestone,
        visualState: visualState // Used for conditional rendering
    };
}
\`\`\`

### 2. Conditional Rendering (The Visual Trick)

Instead of complex drawing, you will use simple **conditional rendering** with Tailwind CSS to show the tree's growth.

| `visualState` | Visual Element to Show (Tailwind/HTML) | Demo Impact |
| :--- | :--- | :--- |
| **1 (0-30 min)** | A simple green circle (`bg-green-500 rounded-full h-8 w-8`) labeled "Seed." | Minimalist, shows the start. |
| **2 (30-60 min)** | The circle + a small vertical line (`h-4 w-1 bg-brown-700`) labeled "Sprout." | Shows initial growth. |
| **3 (60-180 min)** | The sprout + a horizontal line and a small leaf icon (`text-green-500`) labeled "Branch." | Visually rewarding, shows a tangible achievement. |
| **4+** | Continue adding simple elements (more leaves, more branches) based on the state. | Provides a clear visual reward for logging more sessions. |

## III. Demo Script Integration

When you perform the live demo, the narrative must emphasize the gamification:

1.  **Before Logging:** Show a goal with `visualState: 2` (Sprout). Say: "This goal is currently a small sprout, having completed 45 minutes of study."
2.  **Log Session:** Log a 30-minute session.
3.  **After Logging:** The app re-renders, and the `calculateGrowth` function pushes the state to `visualState: 3`. Say: "**Look!** By logging that session, we passed the 60-minute milestone, and the sprout has now grown its first branch. The user is rewarded with a tangible visual achievement, not just a number."

This approach ensures you meet the **Creativity and innovation** criteria without adding any complex libraries or significantly increasing the 3-hour workload.
