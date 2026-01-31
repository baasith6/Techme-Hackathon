import { MILESTONES } from './milestones';

export interface Goal {
	id: string;
	name: string;
	targetHours: number;
	userId?: string;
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
	const nextMilestoneIndex = MILESTONES.findIndex((m) => m.minutes > totalMinutes);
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
		isComplete: progressPercentage >= 100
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

