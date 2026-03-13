<script lang="ts">
	import { onMount } from 'svelte';
	import { createEventDispatcher } from 'svelte';
	import Icon from '$lib/components/icons/Icon.svelte';
	import { storage } from '$lib/storage';
	import type { Goal, CustomMilestone, Topic } from '$lib/utils/growthCalculator';
	import type { TreeState } from '$lib/utils/growthCalculator';

	export let goal: Goal;
	export let treeState: TreeState;

	const dispatch = createEventDispatcher();

	let isVisible = false;
	let showMilestones = false;
	let expandedMilestoneId: string | null = null;

	onMount(() => {
		setTimeout(() => {
			isVisible = true;
		}, 100);
	});

	function toggleMilestones() {
		showMilestones = !showMilestones;
	}

	function toggleMilestone(milestoneId: string) {
		expandedMilestoneId = expandedMilestoneId === milestoneId ? null : milestoneId;
	}

	async function toggleTopic(milestoneId: string, topicId: string) {
		if (!goal.milestones) return;

		const milestone = goal.milestones.find((m) => m.id === milestoneId);
		if (!milestone) return;

		const topic = milestone.topics.find((t) => t.id === topicId);
		if (!topic) return;

		// Toggle completion
		topic.completed = !topic.completed;
		if (topic.completed) {
			topic.completedAt = new Date().toISOString();
		} else {
			delete topic.completedAt;
		}

		// Check if milestone is complete
		const allTopicsCompleted = milestone.topics.every((t) => t.completed);
		milestone.completed = allTopicsCompleted;
		if (allTopicsCompleted) {
			milestone.completedAt = new Date().toISOString();
		} else {
			delete milestone.completedAt;
		}

		// Update goal in storage
		storage.updateGoal(goal.id, { milestones: goal.milestones });

		// Dispatch event to parent to recalculate tree state
		dispatch('updated');
	}

	function handleEdit() {
		dispatch('edit', { goal });
	}
</script>

<div
	class="skill-tree-card bg-gradient-to-br from-white via-green-50/30 to-blue-50/30 dark:from-gray-800 dark:via-gray-800/80 dark:to-gray-800/50 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100/50 dark:border-gray-700 backdrop-blur-sm animate-fade-in"
	style="animation-delay: {Math.random() * 0.2}s"
>
	<!-- Skill Name with Icon and Edit Button -->
	<div class="flex items-center justify-between mb-4">
		<div class="flex items-center gap-3">
			<div class="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
				<Icon name="target" size={24} class="text-green-600 dark:text-green-400" />
			</div>
			<h3 class="text-xl font-bold text-gray-800 dark:text-gray-100">{goal.name}</h3>
		</div>
		{#if goal.useCustomMilestones && goal.milestones}
			<button
				on:click={handleEdit}
				class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 p-2 hover:bg-blue-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
				title="Edit Milestones"
				aria-label="Edit Milestones"
			>
				<Icon name="edit" size={18} />
			</button>
		{/if}
	</div>

	<!-- Tree Visualization with Enhanced Animations -->
	<div class="tree-container flex justify-center items-end h-64 mb-6 relative">
		{#if treeState.visualState === 1}
			<!-- Seed -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed-canopy bg-gradient-to-br from-green-400 via-green-500 to-emerald-500 rounded-full h-24 w-24 shadow-2xl animate-seed-pulse border-4 border-green-200 flex items-center justify-center tree-glow"
				>
					<Icon name="sprout" size={40} class="text-white drop-shadow-lg" />
				</div>
				<p class="text-sm text-gray-600 mt-4 font-semibold flex items-center gap-2">
					<Icon name="sprout" size={14} class="text-green-600" />
					Seed Planted
				</p>
			</div>
		{:else if treeState.visualState === 2}
			<!-- Sprout -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed-canopy bg-gradient-to-br from-green-400 via-green-500 to-emerald-500 rounded-full h-24 w-24 shadow-2xl border-4 border-green-300 flex items-center justify-center tree-glow"
				>
					<Icon name="sprout" size={40} class="text-white drop-shadow-lg" />
				</div>
				<div class="trunk bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 w-5 h-16 rounded-full shadow-lg animate-trunk-grow trunk-shadow"></div>
				<p class="text-sm text-gray-600 mt-4 font-semibold flex items-center gap-2">
					<Icon name="leaf" size={14} class="text-green-600" />
					First Sprout
				</p>
			</div>
		{:else if treeState.visualState === 3}
			<!-- Branch -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed-canopy bg-gradient-to-br from-green-400 via-green-500 to-emerald-500 rounded-full h-24 w-24 shadow-2xl border-4 border-green-300 flex items-center justify-center tree-glow"
				>
					<Icon name="sprout" size={40} class="text-white drop-shadow-lg" />
				</div>
				<div class="trunk bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 w-5 h-20 rounded-full shadow-lg trunk-shadow"></div>
				<div class="flex items-center gap-5 -mt-2">
					<div class="branch bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 w-14 h-2.5 rounded-full shadow-md animate-branch-extend branch-shadow"></div>
					<div
						class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-7 w-7 shadow-xl animate-leaf-sway leaf-1 flex items-center justify-center leaf-glow"
					>
						<Icon name="leaf" size={14} class="text-white drop-shadow-md" />
					</div>
				</div>
				<p class="text-sm text-gray-600 mt-4 font-semibold flex items-center gap-2">
					<Icon name="tree-pine" size={14} class="text-green-600" />
					First Branch
				</p>
			</div>
		{:else if treeState.visualState === 4}
			<!-- Tree -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed-canopy bg-gradient-to-br from-green-400 via-green-500 to-emerald-500 rounded-full h-24 w-24 shadow-2xl border-4 border-green-300 flex items-center justify-center tree-glow"
				>
					<Icon name="sprout" size={40} class="text-white drop-shadow-lg" />
				</div>
				<div class="trunk bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 w-5 h-28 rounded-full shadow-lg trunk-shadow"></div>
				<div class="flex items-center gap-10 -mt-2">
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 w-12 h-2.5 rounded-full shadow-md branch-shadow"></div>
						<div class="flex gap-2.5 mt-2.5">
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-6 w-6 shadow-xl animate-leaf-sway leaf-1 flex items-center justify-center leaf-glow"
							>
								<Icon name="leaf" size={12} class="text-white drop-shadow-md" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-6 w-6 shadow-xl animate-leaf-sway leaf-2 flex items-center justify-center leaf-glow"
							>
								<Icon name="leaf" size={12} class="text-white drop-shadow-md" />
							</div>
						</div>
					</div>
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 w-12 h-2.5 rounded-full shadow-md branch-shadow"></div>
						<div class="flex gap-2.5 mt-2.5">
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-6 w-6 shadow-xl animate-leaf-sway leaf-3 flex items-center justify-center leaf-glow"
							>
								<Icon name="leaf" size={12} class="text-white drop-shadow-md" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-6 w-6 shadow-xl animate-leaf-sway leaf-4 flex items-center justify-center leaf-glow"
							>
								<Icon name="leaf" size={12} class="text-white drop-shadow-md" />
							</div>
						</div>
					</div>
				</div>
				<p class="text-sm text-gray-600 mt-4 font-semibold flex items-center gap-2">
					<Icon name="tree-pine" size={14} class="text-green-600" />
					Growing Tree
				</p>
			</div>
		{:else if treeState.visualState === 7 || treeState.isComplete}
			<!-- Mastered Tree - Simplified Elegant Design -->
			<div class="flex flex-col items-center animate-tree-grow tree-container-glow mastered-tree">
				<!-- Simplified Organic Canopy - 3 Well-Positioned Clusters -->
				<div class="organic-canopy-simplified relative">
					<!-- Main Central Cluster - Prominent & Large -->
					<div class="leaf-cluster cluster-main-simplified bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-28 w-28 absolute top-0 left-1/2 -translate-x-1/2 shadow-2xl tree-glow-flourishing-bright z-10"></div>
					
					<!-- Left Side Cluster - Medium Size -->
					<div class="leaf-cluster cluster-left-simplified bg-gradient-to-br from-green-400 via-green-500 to-emerald-500 rounded-full h-20 w-20 absolute top-4 left-2 shadow-xl tree-glow z-8"></div>
					
					<!-- Right Side Cluster - Medium Size -->
					<div class="leaf-cluster cluster-right-simplified bg-gradient-to-br from-green-400 via-green-500 to-emerald-500 rounded-full h-20 w-20 absolute top-4 right-2 shadow-xl tree-glow z-8"></div>
					
					<!-- Strategic Flowers - 4 Larger, Well-Placed -->
					<div class="flower flower-main bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-full h-5 w-5 absolute top-8 left-1/2 -translate-x-1/2 shadow-xl animate-flower-pulse flex items-center justify-center z-15" style="animation-delay: 0s">
						<span class="text-yellow-700 text-xs">🌸</span>
					</div>
					<div class="flower flower-left bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-full h-4 w-4 absolute top-6 left-8 shadow-lg animate-flower-pulse flex items-center justify-center z-15" style="animation-delay: 0.5s">
						<span class="text-yellow-700 text-[10px]">🌸</span>
					</div>
					<div class="flower flower-right bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-full h-4 w-4 absolute top-6 right-8 shadow-lg animate-flower-pulse flex items-center justify-center z-15" style="animation-delay: 1s">
						<span class="text-yellow-700 text-[10px]">🌸</span>
					</div>
					<div class="flower flower-bottom bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-full h-4 w-4 absolute top-16 left-1/2 -translate-x-1/2 shadow-lg animate-flower-pulse flex items-center justify-center z-15" style="animation-delay: 1.5s">
						<span class="text-yellow-700 text-[10px]">🌸</span>
					</div>
				</div>
				
				<!-- Taller Trunk with Better Spacing -->
				<div class="trunk bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 w-6 h-32 rounded-full shadow-xl trunk-shadow mt-4"></div>
				
				<!-- Clean Branches with Better Spacing -->
				<div class="flex items-center gap-20 -mt-4 relative">
					<!-- Left Branch -->
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 w-20 h-3.5 rounded-full shadow-lg branch-shadow"></div>
					</div>
					<!-- Right Branch -->
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 w-20 h-3.5 rounded-full shadow-lg branch-shadow"></div>
					</div>
				</div>
				
				<!-- Cleaner Mastered Banner -->
				<div class="mastered-banner-simplified mt-6 px-6 py-3 bg-gradient-to-r from-green-400 via-green-500 to-emerald-500 rounded-xl shadow-2xl border-2 border-green-300 animate-scale-in">
					<p class="text-white font-bold text-base flex items-center justify-center gap-2">
						<Icon name="award" size={18} class="text-yellow-200" />
						{goal.name} - Mastered
					</p>
				</div>
			</div>
		{:else if treeState.visualState >= 5}
			<!-- Flourishing Tree - Premium Enhanced -->
			<div class="flex flex-col items-center animate-tree-grow tree-container-glow">
				<!-- Large Canopy with Bright Glow -->
				<div
					class="seed-canopy bg-gradient-to-br from-green-400 via-green-500 to-emerald-500 rounded-full h-32 w-32 shadow-2xl border-4 border-green-200 flex items-center justify-center tree-glow-flourishing-bright"
				>
					<Icon name="tree-pine" size={40} class="text-white drop-shadow-2xl" />
				</div>
				<!-- Taller Trunk with Reversed Gradient (lighter top, darker bottom) -->
				<div class="trunk bg-gradient-to-b from-amber-700 via-amber-800 to-amber-900 w-6 h-36 rounded-full shadow-xl trunk-shadow"></div>
				<!-- Two Main Branches with 3 Leaves Each -->
				<div class="flex items-center gap-14 -mt-2">
					<!-- Left Branch -->
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 w-20 h-3.5 rounded-full shadow-lg branch-shadow"></div>
						<div class="flex gap-2.5 mt-3.5">
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-8 w-8 shadow-2xl animate-leaf-sway leaf-1 flex items-center justify-center leaf-glow-bright"
							>
								<Icon name="leaf" size={16} class="text-white drop-shadow-lg stroke-2" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-8 w-8 shadow-2xl animate-leaf-sway leaf-2 flex items-center justify-center leaf-glow-bright"
							>
								<Icon name="leaf" size={16} class="text-white drop-shadow-lg stroke-2" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-8 w-8 shadow-2xl animate-leaf-sway leaf-3 flex items-center justify-center leaf-glow-bright"
							>
								<Icon name="leaf" size={16} class="text-white drop-shadow-lg stroke-2" />
							</div>
						</div>
					</div>
					<!-- Right Branch -->
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-700 via-amber-800 to-amber-900 w-20 h-3.5 rounded-full shadow-lg branch-shadow"></div>
						<div class="flex gap-2.5 mt-3.5">
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-8 w-8 shadow-2xl animate-leaf-sway leaf-4 flex items-center justify-center leaf-glow-bright"
							>
								<Icon name="leaf" size={16} class="text-white drop-shadow-lg stroke-2" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-8 w-8 shadow-2xl animate-leaf-sway leaf-1 flex items-center justify-center leaf-glow-bright"
							>
								<Icon name="leaf" size={16} class="text-white drop-shadow-lg stroke-2" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-500 via-emerald-500 to-green-600 rounded-full h-8 w-8 shadow-2xl animate-leaf-sway leaf-2 flex items-center justify-center leaf-glow-bright"
							>
								<Icon name="leaf" size={16} class="text-white drop-shadow-lg stroke-2" />
							</div>
						</div>
					</div>
				</div>
				<p class="text-sm text-gray-700 mt-5 font-bold flex items-center gap-2">
					<Icon name="award" size={16} class="text-green-600" />
					Flourishing Tree
				</p>
			</div>
		{/if}
	</div>

	<!-- Progress Info -->
	<div class="progress-info space-y-3">
		<div class="flex justify-between items-center mb-2">
			<span class="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
				<Icon name="trending-up" size={16} />
				Progress
			</span>
			<span class="text-lg font-bold gradient-text">{treeState.progressPercentage}%</span>
		</div>
		<div class="progress-bar bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-2 overflow-hidden shadow-inner">
			<div
				class="progress-fill bg-gradient-to-r from-green-400 via-green-500 to-green-600 h-3 rounded-full transition-all duration-500 ease-out shadow-md"
				style="width: {treeState.progressPercentage}%"
			></div>
		</div>
		<div class="flex justify-between items-center text-xs">
			{#if goal.useCustomMilestones && goal.milestones && goal.milestones.length > 0}
				{@const completedMilestones = goal.milestones.filter(m => m.completed).length}
				{@const totalMilestones = goal.milestones.length}
				{@const hoursPerMilestone = goal.targetHours / totalMilestones}
				{@const completedHours = completedMilestones * hoursPerMilestone}
				<p class="text-gray-600 dark:text-gray-400 font-medium">
					{completedHours.toFixed(1)}h / {goal.targetHours.toFixed(1)}h
					<span class="text-gray-400 dark:text-gray-500 ml-1">
						({completedMilestones}/{totalMilestones} milestones)
					</span>
				</p>
			{:else}
				<p class="text-gray-600 dark:text-gray-400 font-medium">
					{treeState.totalHours.toFixed(1)}h / {goal.targetHours}h
				</p>
			{/if}
			{#if treeState.isComplete}
				<span class="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full font-semibold flex items-center gap-1">
					<Icon name="award" size={12} />
					Complete!
				</span>
			{/if}
		</div>
		<div
			class="milestone-badge px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border border-green-200 dark:border-green-800/30"
		>
			<p class="text-sm font-semibold text-green-700 dark:text-green-400 flex items-center gap-2">
				<Icon name="award" size={16} />
				{treeState.currentMilestone}
			</p>
			{#if goal.useCustomMilestones && goal.milestones && goal.milestones.length > 0}
				{@const completedMilestones = goal.milestones.filter(m => m.completed).length}
				{@const totalMilestones = goal.milestones.length}
				{@const hoursPerMilestone = goal.targetHours / totalMilestones}
				{#if !treeState.isComplete}
					<p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
						{completedMilestones}/{totalMilestones} milestones completed
						<span class="text-gray-400 dark:text-gray-500"> • {hoursPerMilestone.toFixed(1)}h per milestone</span>
					</p>
				{:else}
					<p class="text-xs text-green-600 dark:text-green-400 mt-1 font-medium">
						All {totalMilestones} milestones completed! 🎉
					</p>
				{/if}
			{:else if !treeState.isComplete}
				<p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
					Next: {treeState.nextMilestone} ({Math.ceil(treeState.minutesToNextMilestone / 60)}h away)
				</p>
			{/if}
		</div>

		<!-- Milestones & Topics Section (for custom milestones) -->
		{#if goal.useCustomMilestones && goal.milestones && goal.milestones.length > 0}
			<div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
				<button
					on:click={toggleMilestones}
					class="w-full flex items-center justify-between text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
					aria-label="Toggle Milestones"
					aria-expanded={showMilestones}
				>
					<span class="flex items-center gap-2">
						<Icon name="list" size={16} />
						Milestones & Topics
					</span>
					<Icon
						name={showMilestones ? 'chevron-up' : 'chevron-down'}
						size={16}
						class="transition-transform"
					/>
				</button>

				{#if showMilestones}
					<div class="mt-3 space-y-2 max-h-64 overflow-y-auto">
						{#each goal.milestones.sort((a, b) => a.order - b.order) as milestone (milestone.id)}
							{@const completedTopics = milestone.topics.filter((t) => t.completed).length}
							{@const totalTopics = milestone.topics.length}
							{@const isExpanded = expandedMilestoneId === milestone.id}
							<div
								class="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden transition-colors {milestone.completed
									? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-800/30'
									: 'bg-white dark:bg-gray-800'}"
							>
								<button
									on:click={() => toggleMilestone(milestone.id)}
									class="w-full px-3 py-2 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
									aria-label="Toggle Topics for {milestone.name}"
									aria-expanded={isExpanded}
								>
									<div class="flex items-center gap-2 flex-1">
										<input
											type="checkbox"
											checked={milestone.completed}
											class="w-4 h-4 text-green-600 rounded"
											disabled
											aria-label="{milestone.name} completed"
										/>
										<span class="font-medium text-sm {milestone.completed
											? 'text-green-700 dark:text-green-500 line-through'
											: 'text-gray-800 dark:text-gray-200'}">
											{milestone.name}
										</span>
										<span class="text-xs text-gray-500 dark:text-gray-400">
											({completedTopics}/{totalTopics})
										</span>
									</div>
									<Icon
										name={isExpanded ? 'chevron-up' : 'chevron-down'}
										size={14}
										class="text-gray-400 dark:text-gray-500"
									/>
								</button>

								{#if isExpanded}
									<div class="px-3 pb-3 space-y-2 border-t border-gray-200 dark:border-gray-700 pt-2">
										{#each milestone.topics as topic (topic.id)}
											<label
												class="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 p-2 rounded transition-colors {topic.completed
													? 'text-gray-500 dark:text-gray-500'
													: 'text-gray-700 dark:text-gray-300'}"
											>
												<input
													type="checkbox"
													checked={topic.completed}
													on:change={() => toggleTopic(milestone.id, topic.id)}
													class="w-4 h-4 text-green-600 dark:text-green-500 rounded focus:ring-green-500 dark:focus:ring-green-400 dark:bg-gray-700 dark:border-gray-600"
												/>
												<span class={topic.completed ? 'line-through' : ''}>
													{topic.name}
												</span>
												{#if topic.completed && topic.completedAt}
													<span class="text-xs text-gray-400 dark:text-gray-500 ml-auto">
														{new Date(topic.completedAt).toLocaleDateString()}
													</span>
												{/if}
											</label>
										{/each}
									</div>
								{/if}
							</div>
						{/each}
					</div>
				{/if}
			</div>
		{/if}
	</div>
</div>

<style>
	.skill-tree-card {
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		position: relative;
		overflow: hidden;
	}

	.skill-tree-card:hover {
		transform: translateY(-4px) scale(1.02);
	}

	/* Enhanced tree part animations */
	.trunk {
		transform-origin: bottom;
		position: relative;
	}

	.branch {
		transform-origin: left;
		position: relative;
	}

	.leaf {
		transform-origin: center;
		position: relative;
	}

	/* Glow effects for tree elements */
	.tree-glow {
		box-shadow: 0 0 20px rgba(34, 197, 94, 0.3), 0 0 40px rgba(34, 197, 94, 0.2),
			0 0 60px rgba(34, 197, 94, 0.1);
	}

	.tree-glow-flourishing {
		box-shadow: 0 0 25px rgba(34, 197, 94, 0.4), 0 0 50px rgba(34, 197, 94, 0.3),
			0 0 75px rgba(34, 197, 94, 0.2), 0 0 100px rgba(34, 197, 94, 0.1);
		animation: flourishPulse 3s ease-in-out infinite;
	}

	.tree-glow-flourishing-bright {
		box-shadow: 0 0 30px rgba(34, 197, 94, 0.6), 0 0 60px rgba(34, 197, 94, 0.5),
			0 0 90px rgba(34, 197, 94, 0.4), 0 0 120px rgba(34, 197, 94, 0.3),
			0 0 150px rgba(34, 197, 94, 0.2);
		animation: flourishPulseBright 3s ease-in-out infinite;
	}

	.leaf-glow {
		box-shadow: 0 0 10px rgba(34, 197, 94, 0.4), 0 0 20px rgba(34, 197, 94, 0.2);
	}

	.leaf-glow-bright {
		box-shadow: 0 0 15px rgba(34, 197, 94, 0.6), 0 0 30px rgba(34, 197, 94, 0.4),
			0 0 45px rgba(34, 197, 94, 0.2);
	}

	.tree-container-glow {
		position: relative;
	}

	.tree-container-glow::before {
		content: '';
		position: absolute;
		inset: -10px;
		background: radial-gradient(
			ellipse at center,
			rgba(34, 197, 94, 0.12) 0%,
			rgba(34, 197, 94, 0.06) 40%,
			transparent 70%
		);
		border-radius: 50%;
		pointer-events: none;
		z-index: -1;
	}

	.trunk-shadow {
		filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.4));
	}

	.branch-shadow {
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
	}

	@keyframes flourishPulse {
		0%, 100% {
			box-shadow: 0 0 25px rgba(34, 197, 94, 0.4), 0 0 50px rgba(34, 197, 94, 0.3),
				0 0 75px rgba(34, 197, 94, 0.2), 0 0 100px rgba(34, 197, 94, 0.1);
		}
		50% {
			box-shadow: 0 0 30px rgba(34, 197, 94, 0.5), 0 0 60px rgba(34, 197, 94, 0.4),
				0 0 90px rgba(34, 197, 94, 0.3), 0 0 120px rgba(34, 197, 94, 0.2);
		}
	}

	@keyframes flourishPulseBright {
		0%, 100% {
			box-shadow: 0 0 30px rgba(34, 197, 94, 0.6), 0 0 60px rgba(34, 197, 94, 0.5),
				0 0 90px rgba(34, 197, 94, 0.4), 0 0 120px rgba(34, 197, 94, 0.3),
				0 0 150px rgba(34, 197, 94, 0.2);
		}
		50% {
			box-shadow: 0 0 40px rgba(34, 197, 94, 0.7), 0 0 80px rgba(34, 197, 94, 0.6),
				0 0 120px rgba(34, 197, 94, 0.5), 0 0 160px rgba(34, 197, 94, 0.4),
				0 0 200px rgba(34, 197, 94, 0.3);
		}
	}

	/* Enhanced seed pulse for better visibility */
	.seed-canopy {
		position: relative;
	}

	.seed-canopy::before {
		content: '';
		position: absolute;
		inset: -4px;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(34, 197, 94, 0.2), transparent 70%);
		opacity: 0;
		animation: ripple 2s ease-out infinite;
	}

	@keyframes ripple {
		0% {
			opacity: 0;
			transform: scale(0.8);
		}
		50% {
			opacity: 1;
		}
		100% {
			opacity: 0;
			transform: scale(1.2);
		}
	}

	/* Enhanced trunk shadow */
	.trunk {
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
	}

	/* Enhanced branch shadow */
	.branch {
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));
	}

	/* Simplified Organic Canopy Styles */
	.organic-canopy-simplified {
		width: 180px;
		height: 120px;
		position: relative;
		margin: 0 auto 15px;
	}

	.leaf-cluster {
		position: absolute;
		border: 3px solid rgba(34, 197, 94, 0.25);
		animation: clusterFloatSmooth 5s ease-in-out infinite;
	}

	.cluster-main-simplified {
		z-index: 10;
		animation-delay: 0s;
		border-width: 4px;
		border-color: rgba(34, 197, 94, 0.4);
	}

	.cluster-left-simplified {
		z-index: 8;
		animation-delay: 0.8s;
	}

	.cluster-right-simplified {
		z-index: 8;
		animation-delay: 1.2s;
	}

	@keyframes clusterFloatSmooth {
		0%, 100% {
			transform: translateY(0) scale(1);
			opacity: 1;
		}
		50% {
			transform: translateY(-4px) scale(1.03);
			opacity: 0.95;
		}
	}

	/* Simplified Flower Styles - Larger & More Visible */
	.flower {
		z-index: 15;
		border: 2px solid rgba(251, 191, 36, 0.5);
		animation: flowerPulseSmooth 2.5s ease-in-out infinite;
		box-shadow: 0 0 8px rgba(251, 191, 36, 0.4);
	}

	.flower-main {
		border-width: 3px;
		border-color: rgba(251, 191, 36, 0.6);
		box-shadow: 0 0 12px rgba(251, 191, 36, 0.5);
	}

	@keyframes flowerPulseSmooth {
		0%, 100% {
			transform: scale(1) rotate(0deg);
			opacity: 1;
		}
		50% {
			transform: scale(1.2) rotate(5deg);
			opacity: 0.95;
		}
	}

	.animate-flower-pulse {
		animation: flowerPulseSmooth 2.5s ease-in-out infinite;
	}

	/* Mastered Tree Container */
	.mastered-tree {
		position: relative;
	}

	.mastered-tree::before {
		content: '';
		position: absolute;
		inset: -10px;
		background: radial-gradient(
			ellipse at center,
			rgba(34, 197, 94, 0.15) 0%,
			rgba(34, 197, 94, 0.08) 40%,
			transparent 70%
		);
		border-radius: 50%;
		pointer-events: none;
		z-index: -1;
		animation: masteredGlow 3s ease-in-out infinite;
	}

	@keyframes masteredGlow {
		0%, 100% {
			opacity: 0.6;
			transform: scale(1);
		}
		50% {
			opacity: 0.8;
			transform: scale(1.05);
		}
	}

	/* Simplified Mastered Banner - Cleaner Design */
	.mastered-banner-simplified {
		position: relative;
		overflow: hidden;
		box-shadow: 0 0 25px rgba(34, 197, 94, 0.4), 0 0 50px rgba(34, 197, 94, 0.25),
			0 0 75px rgba(34, 197, 94, 0.15);
	}

	.mastered-banner-simplified::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(
			90deg,
			transparent,
			rgba(255, 255, 255, 0.25),
			transparent
		);
		animation: bannerShineSmooth 4s ease-in-out infinite;
	}

	@keyframes bannerShineSmooth {
		0% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(100%);
		}
	}
</style>
