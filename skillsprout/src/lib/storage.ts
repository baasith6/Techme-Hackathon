import type { Goal, Session } from './utils/growthCalculator';

const STORAGE_KEYS = {
	GOALS: 'skillsprout_goals',
	SESSIONS: 'skillsprout_sessions',
	USER: 'skillsprout_user'
};

export interface User {
	id: string;
	email: string;
	name?: string;
}

export const storage = {
	// User management
	getUser(): User | null {
		if (typeof window === 'undefined') return null;
		const data = localStorage.getItem(STORAGE_KEYS.USER);
		return data ? JSON.parse(data) : null;
	},

	saveUser(user: User): void {
		if (typeof window === 'undefined') return;
		localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
	},

	clearUser(): void {
		if (typeof window === 'undefined') return;
		localStorage.removeItem(STORAGE_KEYS.USER);
	},

	// Goals management
	getGoals(): Goal[] {
		if (typeof window === 'undefined') return [];
		const data = localStorage.getItem(STORAGE_KEYS.GOALS);
		return data ? JSON.parse(data) : [];
	},

	saveGoal(goal: Omit<Goal, 'id'>): Goal {
		const goals = this.getGoals();
		const newGoal: Goal = {
			...goal,
			id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
		};
		goals.push(newGoal);
		localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
		return newGoal;
	},

	updateGoal(goalId: string, updates: Partial<Goal>): void {
		const goals = this.getGoals();
		const index = goals.findIndex((g) => g.id === goalId);
		if (index !== -1) {
			goals[index] = { ...goals[index], ...updates };
			localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
		}
	},

	deleteGoal(goalId: string): void {
		const goals = this.getGoals().filter((g) => g.id !== goalId);
		localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
		// Also delete related sessions
		const sessions = this.getSessions().filter((s) => s.goalId !== goalId);
		localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
	},

	// Sessions management
	getSessions(): Session[] {
		if (typeof window === 'undefined') return [];
		const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
		return data ? JSON.parse(data) : [];
	},

	saveSession(session: Omit<Session, 'id'>): Session {
		const sessions = this.getSessions();
		const newSession: Session = {
			...session,
			id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
		};
		sessions.push(newSession);
		localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
		return newSession;
	},

	deleteSession(sessionId: string): void {
		const sessions = this.getSessions().filter((s) => s.id !== sessionId);
		localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
	},

	// Clear all data
	clearAll(): void {
		if (typeof window === 'undefined') return;
		localStorage.removeItem(STORAGE_KEYS.GOALS);
		localStorage.removeItem(STORAGE_KEYS.SESSIONS);
		localStorage.removeItem(STORAGE_KEYS.USER);
	}
};

