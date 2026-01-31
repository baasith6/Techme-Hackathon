import { writable } from 'svelte/store';
import { storage, type User } from '$lib/storage';

function createAuthStore() {
	const { subscribe, set, update } = writable<User | null>(storage.getUser());

	// Load user from storage on init
	if (typeof window !== 'undefined') {
		const savedUser = storage.getUser();
		if (savedUser) {
			set(savedUser);
		}
	}

	return {
		subscribe,
		login: async (email: string, password: string) => {
			// Simple login - just create/use user based on email
			// In localStorage, we don't need password verification for demo
			let user = storage.getUser();
			
			if (!user || user.email !== email) {
				// Create new user
				user = {
					id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
					email: email,
					name: email.split('@')[0] // Use email prefix as name
				};
				storage.saveUser(user);
			}
			
			set(user);
			return user;
		},
		logout: () => {
			storage.clearUser();
			set(null);
		},
		register: async (email: string, password: string, passwordConfirm: string) => {
			// Create new user
			const user: User = {
				id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
				email: email,
				name: email.split('@')[0]
			};
			storage.saveUser(user);
			set(user);
			return user;
		}
	};
}

export const authStore = createAuthStore();
