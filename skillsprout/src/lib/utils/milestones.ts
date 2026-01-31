export interface Milestone {
	minutes: number;
	name: string;
	visualState: number;
}

export const MILESTONES: Milestone[] = [
	{ minutes: 0, name: 'Seed Planted', visualState: 1 },
	{ minutes: 30, name: 'First Sprout', visualState: 2 },
	{ minutes: 60, name: 'First Branch Sprouted', visualState: 3 },
	{ minutes: 180, name: 'Core Concepts Unlocked', visualState: 4 },
	{ minutes: 600, name: 'Growing Tree', visualState: 5 },
	{ minutes: 1200, name: 'Flourishing Tree', visualState: 6 },
	{ minutes: Infinity, name: 'Mastered', visualState: 7 } // Special state for 100% completion
];

