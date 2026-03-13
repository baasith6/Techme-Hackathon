<script lang="ts">
	import { onMount } from 'svelte';
	import { authStore } from '$lib/stores/auth';
	import { storage } from '$lib/storage';
	import { calculateTreeState, checkMilestoneUnlock, type Goal, type Session } from '$lib/utils/growthCalculator';
	import SkillTree from '$lib/components/SkillTree.svelte';
	import PlantSeedModal from '$lib/components/PlantSeedModal.svelte';
	import LogSessionModal from '$lib/components/LogSessionModal.svelte';
	import LoginModal from '$lib/components/LoginModal.svelte';
	import MilestoneNotification from '$lib/components/MilestoneNotification.svelte';
	import EditMilestoneModal from '$lib/components/EditMilestoneModal.svelte';
	import type { TreeState } from '$lib/utils/growthCalculator';
	import Icon from '$lib/components/icons/Icon.svelte';

	let goals: Goal[] = [];
	let sessions: Session[] = [];
	let showPlantModal = false;
	let showLogModal = false;
	let showLoginModal = false;
	let showEditModal = false;
	let editingGoal: Goal | null = null;
	let milestoneNotification: { name: string } | null = null;
	let previousTreeStates: Map<string, TreeState> = new Map();
	let isDarkMode = false;

	$: isAuthenticated = $authStore !== null;
	$: currentUser = $authStore;

	onMount(() => {
		// Check system preference or local storage
		if (typeof window !== 'undefined') {
			const savedMode = localStorage.getItem('darkMode');
			if (savedMode) {
				isDarkMode = savedMode === 'true';
			} else {
				isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
			}
			applyDarkMode();
		}

		if ($authStore) {
			loadData();
		} else {
			showLoginModal = true;
		}
	});

	function loadData() {
		if (!$authStore) return;
		loadGoals();
		loadSessions();
	}

	function loadGoals() {
		if (!$authStore) return;
		goals = storage.getGoals();
	}

	function loadSessions() {
		if (!$authStore) return;
		sessions = storage.getSessions();
		// Check for milestone unlocks
		checkForMilestoneUnlocks();
	}

	function checkForMilestoneUnlocks() {
		goals.forEach((goal) => {
			const goalSessions = sessions.filter((s) => s.goalId === goal.id);
			const currentState = calculateTreeState(goal, goalSessions);
			const previousState = previousTreeStates.get(goal.id);

			const unlock = checkMilestoneUnlock(previousState, currentState);
			if (unlock) {
				milestoneNotification = { name: unlock.name };
				setTimeout(() => {
					milestoneNotification = null;
				}, 5000);
			}

			previousTreeStates.set(goal.id, currentState);
		});
	}

	function handleGoalCreated(event: CustomEvent) {
		const { name, targetHours, milestones, useCustomMilestones } = event.detail;
		if (!$authStore) return;

		const newGoal = storage.saveGoal({
			name,
			targetHours,
			userId: $authStore.id,
			milestones: milestones || [],
			useCustomMilestones: useCustomMilestones || false
		});

		goals = [...goals, newGoal];
		showPlantModal = false;
	}

	function handleSessionLogged(event: CustomEvent) {
		const { goalId, durationMinutes, notes } = event.detail;
		if (!$authStore) return;

		const newSession = storage.saveSession({
			goalId,
			durationMinutes,
			userId: $authStore.id,
			notes: notes || undefined
		});

		sessions = [...sessions, newSession];

		// Check for milestone unlock
		const goal = goals.find((g) => g.id === goalId);
		if (goal) {
			const goalSessions = sessions.filter((s) => s.goalId === goalId);
			const currentState = calculateTreeState(goal, goalSessions);
			const previousState = previousTreeStates.get(goalId);

			const unlock = checkMilestoneUnlock(previousState, currentState);
			if (unlock) {
				milestoneNotification = { name: unlock.name };
				setTimeout(() => {
					milestoneNotification = null;
				}, 5000);
			}

			previousTreeStates.set(goalId, currentState);
		}

		showLogModal = false;
	}

	function handleLogout() {
		authStore.logout();
		goals = [];
		sessions = [];
		previousTreeStates.clear();
		showLoginModal = true;
	}

	function handleLoginSuccess() {
		showLoginModal = false;
		loadData();
	}

	function handleTreeUpdated() {
		// Reload goals to get updated milestone data
		loadGoals();
		loadSessions();
	}

	function handleEditGoal(event: CustomEvent) {
		editingGoal = event.detail.goal;
		showEditModal = true;
	}

	function handleMilestonesSaved(event: CustomEvent) {
		const { goalId, milestones } = event.detail;
		storage.updateGoal(goalId, { milestones });
		loadGoals();
		loadSessions();
		showEditModal = false;
		editingGoal = null;
	}

	function toggleDarkMode() {
		isDarkMode = !isDarkMode;
		applyDarkMode();
		if (typeof window !== 'undefined') {
			localStorage.setItem('darkMode', isDarkMode.toString());
		}
	}

	function applyDarkMode() {
		if (typeof document !== 'undefined') {
			if (isDarkMode) {
				document.documentElement.classList.add('dark');
			} else {
				document.documentElement.classList.remove('dark');
			}
		}
	}
</script>

{#if !isAuthenticated}
	<!-- Login Screen -->
	<main
		class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4 transition-colors duration-300"
	>
		<div class="absolute top-4 right-4">
			<button
				on:click={toggleDarkMode}
				class="p-2 rounded-full bg-white/20 dark:bg-gray-800/50 backdrop-blur-sm text-gray-800 dark:text-gray-200 hover:bg-white/40 dark:hover:bg-gray-700 transition-colors shadow-sm"
				aria-label="Toggle dark mode"
			>
				{#if isDarkMode}
					<Icon name="sun" size={20} />
				{:else}
					<Icon name="moon" size={20} />
				{/if}
			</button>
		</div>

		<div class="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md w-full animate-scale-in border border-white/20 dark:border-gray-700 transition-colors duration-300">
			<div class="text-center mb-6">
				<div class="flex justify-center mb-4">
					<div class="p-4 bg-green-100 rounded-full">
						<Icon name="sprout" size={48} class="text-green-600" />
					</div>
				</div>
				<h1 class="text-5xl font-bold gradient-text mb-2">SkillSprout</h1>
				<p class="text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2">
					<Icon name="sprout" size={20} />
					Grow your skills, one session at a time
				</p>
			</div>
			{#if showLoginModal}
				<LoginModal on:success={handleLoginSuccess} />
			{/if}
		</div>
	</main>
{:else}
	<!-- Main App -->
	<main class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-6 md:p-8 transition-colors duration-300">
		<!-- Header with Logout -->
		<header
			class="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 animate-fade-in"
		>
			<div>
				<h1 class="text-5xl font-bold gradient-text mb-2">SkillSprout</h1>
				<p class="text-gray-600 dark:text-gray-300 text-lg">Grow your skills, one session at a time</p>
			</div>
			<div class="flex items-center gap-4">
				<button
					on:click={toggleDarkMode}
					class="p-2 rounded-full bg-white/50 dark:bg-gray-800/80 backdrop-blur-sm text-gray-800 dark:text-gray-200 hover:bg-white/80 dark:hover:bg-gray-700 transition-colors shadow-sm"
					aria-label="Toggle dark mode"
				>
					{#if isDarkMode}
						<Icon name="sun" size={20} />
					{:else}
						<Icon name="moon" size={20} />
					{/if}
				</button>
				<div class="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-md flex items-center gap-2 transition-colors duration-300 border border-transparent dark:border-gray-700">
					<Icon name="user" size={16} class="text-gray-600 dark:text-gray-400" />
					<span class="text-sm text-gray-700 dark:text-gray-200 font-medium">{currentUser?.email}</span>
				</div>
				<button on:click={handleLogout} class="btn-danger flex items-center gap-2">
					<Icon name="log-out" size={16} />
					Logout
				</button>
			</div>
		</header>

		<!-- Action Buttons -->
		<div class="mb-8 flex flex-wrap gap-4 animate-fade-in">
			<button
				on:click={() => (showPlantModal = true)}
				class="btn-primary flex items-center gap-2 text-lg"
			>
				<Icon name="sprout" size={20} />
				<span>Plant New Skill</span>
			</button>
		</div>

		<!-- Canvas: Skill Trees -->
		{#if goals.length > 0}
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{#each goals as goal, index (goal.id)}
					{@const goalSessions = sessions.filter((s) => s.goalId === goal.id)}
					{@const treeState = calculateTreeState(goal, goalSessions)}
					<div class="animate-fade-in" style="animation-delay: {index * 0.1}s">
						<SkillTree {goal} {treeState} on:updated={handleTreeUpdated} on:edit={handleEditGoal} />
					</div>
				{/each}
			</div>
		{:else}
			<!-- Empty State -->
			<div class="text-center py-16 animate-fade-in max-w-2xl mx-auto">
				<div class="flex justify-center mb-6">
					<div class="p-6 bg-green-100 dark:bg-green-900/40 rounded-full animate-bounce-slow shadow-lg">
						<Icon name="sprout" size={64} class="text-green-600 dark:text-green-400" />
					</div>
				</div>
				<h2 class="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4">Ready to grow?</h2>
				<div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-8 shadow-xl border border-white/50 dark:border-gray-700 mb-8 text-left transition-colors duration-300">
					<ol class="space-y-6">
						<li class="flex items-start gap-4">
							<div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">1</div>
							<div>
								<p class="font-semibold text-gray-800 dark:text-gray-200 text-lg">Plant a Skill Seed</p>
								<p class="text-gray-600 dark:text-gray-400 text-sm mt-1">Create a new learning goal and define your target hours. You can even use AI to generate a structured study plan with milestones.</p>
							</div>
						</li>
						<li class="flex items-start gap-4">
							<div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">2</div>
							<div>
								<p class="font-semibold text-gray-800 dark:text-gray-200 text-lg">Log Study Sessions</p>
								<p class="text-gray-600 dark:text-gray-400 text-sm mt-1">Whenever you spend time learning, log your session. Every minute counts towards your progress!</p>
							</div>
						</li>
						<li class="flex items-start gap-4">
							<div class="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">3</div>
							<div>
								<p class="font-semibold text-gray-800 dark:text-gray-200 text-lg">Watch Your Tree Grow</p>
								<p class="text-gray-600 dark:text-gray-400 text-sm mt-1">As you log more time and complete topics, your seed will sprout, grow branches, and eventually flourish into a beautiful tree.</p>
							</div>
						</li>
					</ol>
				</div>
				<button
					on:click={() => (showPlantModal = true)}
					class="btn-primary text-lg px-8 py-4 flex items-center gap-2 mx-auto shadow-xl"
				>
					<Icon name="sprout" size={24} />
					<span>Plant Your First Skill Seed</span>
				</button>
			</div>
		{/if}

		<!-- Modals -->
		{#if showPlantModal}
			<PlantSeedModal on:close={() => (showPlantModal = false)} on:created={handleGoalCreated} />
		{/if}

		{#if showLogModal}
			<LogSessionModal
				{goals}
				on:close={() => (showLogModal = false)}
				on:logged={handleSessionLogged}
			/>
		{/if}

		<!-- Milestone Notification -->
		{#if milestoneNotification}
			<MilestoneNotification
				milestoneName={milestoneNotification.name}
				on:dismiss={() => (milestoneNotification = null)}
			/>
		{/if}

		<!-- Edit Milestone Modal -->
		{#if showEditModal && editingGoal}
			<EditMilestoneModal
				goal={editingGoal}
				on:close={() => {
					showEditModal = false;
					editingGoal = null;
				}}
				on:saved={handleMilestonesSaved}
			/>
		{/if}
	</main>
{/if}
