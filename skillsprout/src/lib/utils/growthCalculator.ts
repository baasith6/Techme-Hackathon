import { MILESTONES } from './milestones';

export interface Topic {
	id: string;
	name: string;
	completed: boolean;
	completedAt?: string;
}

export interface CustomMilestone {
	id: string;
	name: string;
	order: number;
	topics: Topic[];
	completed: boolean;
	completedAt?: string;
}

export interface Goal {
	id: string;
	name: string;
	targetHours: number;
	userId?: string;
	milestones?: CustomMilestone[];
	useCustomMilestones?: boolean;
}

export interface Session {
	id: string;
	goalId: string;
	durationMinutes: number;
	userId?: string;
	notes?: string;
}

export interface TreeState {
	goalId: string;
	totalMinutes: number;
	totalHours: number;
	progressPercentage: number;
	currentMilestone: string;
	visualState: number;
	nextMilestone: string;
	minutesToNextMilestone: number;
	isComplete: boolean;
}

export function calculateTreeState(goal: Goal, sessions: Session[]): TreeState {
	const totalMinutes = sessions.reduce((sum, session) => sum + session.durationMinutes, 0);

	// If using custom milestones, calculate progress based on milestone completion
	if (goal.useCustomMilestones && goal.milestones && goal.milestones.length > 0) {
		const completedMilestones = goal.milestones.filter((m) => {
			// Milestone is complete if all topics are completed
			return m.topics.length > 0 && m.topics.every((t) => t.completed);
		});

		const totalMilestones = goal.milestones.length;
		const progressPercentage = totalMilestones > 0 
			? Math.min(100, (completedMilestones.length / totalMilestones) * 100)
			: 0;
		
		const isComplete = progressPercentage >= 100;

		// Find current milestone (first incomplete one)
		const currentMilestoneObj = goal.milestones.find((m) => {
			return !m.completed && m.topics.some((t) => !t.completed);
		}) || goal.milestones[goal.milestones.length - 1];

		// Find next milestone
		const nextMilestoneObj = goal.milestones.find((m) => {
			return !m.completed && m.topics.some((t) => !t.completed);
		});

		// Calculate visual state based on progress
		let visualState = 1;
		if (progressPercentage >= 100) {
			visualState = 7; // Mastered
		} else if (progressPercentage >= 80) {
			visualState = 6; // Flourishing
		} else if (progressPercentage >= 60) {
			visualState = 5; // Growing
		} else if (progressPercentage >= 40) {
			visualState = 4; // Tree
		} else if (progressPercentage >= 20) {
			visualState = 3; // Branch
		} else if (progressPercentage > 0) {
			visualState = 2; // Sprout
		}

		// Calculate time per milestone for display
		const hoursPerMilestone = goal.targetHours / totalMilestones;
		const completedMilestonesCount = completedMilestones.length;
		const completedHours = completedMilestonesCount * hoursPerMilestone;
		const totalHours = goal.targetHours;

		return {
			goalId: goal.id,
			totalMinutes,
			totalHours: completedHours, // Show completed milestone hours
			progressPercentage: Math.round(progressPercentage * 10) / 10,
			currentMilestone: currentMilestoneObj?.name || 'Complete',
			visualState,
			nextMilestone: nextMilestoneObj?.name || 'Complete',
			minutesToNextMilestone: 0, // Not applicable for milestone-based
			isComplete: isComplete
		};
	}

	// Time-based milestones (original logic)
	const totalTargetMinutes = goal.targetHours * 60;
	const progressPercentage = Math.min(100, (totalMinutes / totalTargetMinutes) * 100);
	const isComplete = progressPercentage >= 100;

	// If complete, use Mastered state (visualState 7)
	if (isComplete) {
		const masteredMilestone = MILESTONES.find((m) => m.visualState === 7) || MILESTONES[MILESTONES.length - 1];
		return {
			goalId: goal.id,
			totalMinutes,
			totalHours: totalMinutes / 60,
			progressPercentage: Math.round(progressPercentage * 10) / 10,
			currentMilestone: masteredMilestone.name,
			visualState: 7,
			nextMilestone: 'Complete',
			minutesToNextMilestone: 0,
			isComplete: true
		};
	}

	// Find current milestone
	let currentMilestone = MILESTONES[0];
	let visualState = 1;

	for (let i = MILESTONES.length - 1; i >= 0; i--) {
		if (MILESTONES[i].minutes === Infinity) continue; // Skip mastered milestone
		if (totalMinutes >= MILESTONES[i].minutes) {
			currentMilestone = MILESTONES[i];
			visualState = MILESTONES[i].visualState;
			break;
		}
	}

	// Find next milestone
	const nextMilestoneIndex = MILESTONES.findIndex((m) => m.minutes !== Infinity && m.minutes > totalMinutes);
	const nextMilestone = nextMilestoneIndex !== -1 ? MILESTONES[nextMilestoneIndex] : null;

	const minutesToNextMilestone = nextMilestone ? nextMilestone.minutes - totalMinutes : 0;

	return {
		goalId: goal.id,
		totalMinutes,
		totalHours: totalMinutes / 60,
		progressPercentage: Math.round(progressPercentage * 10) / 10,
		currentMilestone: currentMilestone.name,
		visualState,
		nextMilestone: nextMilestone?.name || 'Complete',
		minutesToNextMilestone,
		isComplete: false
	};
}

export function checkMilestoneUnlock(
	previousState: TreeState | null,
	currentState: TreeState
): { name: string; visualState: number; unlocked: boolean } | null {
	if (!previousState) return null;
	if (currentState.visualState > previousState.visualState) {
		return {
			name: currentState.currentMilestone,
			visualState: currentState.visualState,
			unlocked: true
		};
	}
	return null;
}

