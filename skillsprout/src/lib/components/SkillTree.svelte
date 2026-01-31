<script lang="ts">
	import { onMount } from 'svelte';
	import { Sprout, TreePine, Leaf, Target, TrendingUp, Award } from 'lucide-svelte';
	import type { Goal } from '$lib/utils/growthCalculator';
	import type { TreeState } from '$lib/utils/growthCalculator';

	export let goal: Goal;
	export let treeState: TreeState;

	let isVisible = false;

	onMount(() => {
		setTimeout(() => {
			isVisible = true;
		}, 100);
	});
</script>

<div
	class="skill-tree-card bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100 animate-fade-in"
	style="animation-delay: {Math.random() * 0.2}s"
>
	<!-- Skill Name with Icon -->
	<div class="flex items-center gap-3 mb-4">
		<div class="p-2 bg-green-100 rounded-lg">
			<Target class="w-6 h-6 text-green-600" />
		</div>
		<h3 class="text-xl font-bold text-gray-800">{goal.name}</h3>
	</div>

	<!-- Tree Visualization with Enhanced Animations -->
	<div class="tree-container flex justify-center items-end h-56 mb-6 relative">
		{#if treeState.visualState === 1}
			<!-- Seed -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed bg-gradient-to-br from-green-400 to-green-500 rounded-full h-20 w-20 shadow-xl animate-seed-pulse border-4 border-green-300 flex items-center justify-center"
				>
					<Sprout class="w-8 h-8 text-white" />
				</div>
				<p class="text-xs text-gray-500 mt-3 font-medium flex items-center gap-1">
					<Sprout class="w-3 h-3" />
					Seed Planted
				</p>
			</div>
		{:else if treeState.visualState === 2}
			<!-- Sprout -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed bg-gradient-to-br from-green-500 to-green-600 rounded-full h-20 w-20 shadow-xl border-4 border-green-400 flex items-center justify-center"
				>
					<Sprout class="w-8 h-8 text-white" />
				</div>
				<div class="trunk bg-gradient-to-b from-amber-800 to-amber-900 w-4 h-14 rounded-full shadow-md animate-trunk-grow"></div>
				<p class="text-xs text-gray-500 mt-3 font-medium flex items-center gap-1">
					<Leaf class="w-3 h-3" />
					First Sprout
				</p>
			</div>
		{:else if treeState.visualState === 3}
			<!-- Branch -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed bg-gradient-to-br from-green-500 to-green-600 rounded-full h-20 w-20 shadow-xl border-4 border-green-400 flex items-center justify-center"
				>
					<Sprout class="w-8 h-8 text-white" />
				</div>
				<div class="trunk bg-gradient-to-b from-amber-800 to-amber-900 w-4 h-18 rounded-full shadow-md"></div>
				<div class="flex items-center gap-4 -mt-2">
					<div class="branch bg-gradient-to-r from-amber-800 to-amber-900 w-12 h-2 rounded-full shadow-sm animate-branch-extend"></div>
					<div
						class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-6 w-6 shadow-lg animate-leaf-sway leaf-1 flex items-center justify-center"
					>
						<Leaf class="w-3 h-3 text-white" />
					</div>
				</div>
				<p class="text-xs text-gray-500 mt-3 font-medium flex items-center gap-1">
					<TreePine class="w-3 h-3" />
					First Branch
				</p>
			</div>
		{:else if treeState.visualState === 4}
			<!-- Tree -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed bg-gradient-to-br from-green-500 to-green-600 rounded-full h-20 w-20 shadow-xl border-4 border-green-400 flex items-center justify-center"
				>
					<Sprout class="w-8 h-8 text-white" />
				</div>
				<div class="trunk bg-gradient-to-b from-amber-800 to-amber-900 w-4 h-24 rounded-full shadow-md"></div>
				<div class="flex items-center gap-8 -mt-2">
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-800 to-amber-900 w-10 h-2 rounded-full shadow-sm"></div>
						<div class="flex gap-2 mt-2">
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-1 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-2 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
						</div>
					</div>
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-800 to-amber-900 w-10 h-2 rounded-full shadow-sm"></div>
						<div class="flex gap-2 mt-2">
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-3 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-4 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
						</div>
					</div>
				</div>
				<p class="text-xs text-gray-500 mt-3 font-medium flex items-center gap-1">
					<TreePine class="w-3 h-3" />
					Growing Tree
				</p>
			</div>
		{:else if treeState.visualState >= 5}
			<!-- Complex Tree -->
			<div class="flex flex-col items-center animate-tree-grow">
				<div
					class="seed bg-gradient-to-br from-green-500 to-green-600 rounded-full h-20 w-20 shadow-xl border-4 border-green-400 flex items-center justify-center"
				>
					<TreePine class="w-8 h-8 text-white" />
				</div>
				<div class="trunk bg-gradient-to-b from-amber-800 to-amber-900 w-4 h-28 rounded-full shadow-md"></div>
				<div class="flex items-center gap-10 -mt-2">
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-800 to-amber-900 w-12 h-2 rounded-full shadow-sm"></div>
						<div class="flex gap-1.5 mt-2">
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-1 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-2 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-3 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
						</div>
					</div>
					<div class="flex flex-col items-center">
						<div class="branch bg-gradient-to-r from-amber-800 to-amber-900 w-12 h-2 rounded-full shadow-sm"></div>
						<div class="flex gap-1.5 mt-2">
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-4 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-1 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
							<div
								class="leaf bg-gradient-to-br from-green-600 to-green-700 rounded-full h-5 w-5 shadow-lg animate-leaf-sway leaf-2 flex items-center justify-center"
							>
								<Leaf class="w-2.5 h-2.5 text-white" />
							</div>
						</div>
					</div>
				</div>
				<p class="text-xs text-gray-500 mt-3 font-medium flex items-center gap-1">
					<Award class="w-3 h-3" />
					Flourishing Tree
				</p>
			</div>
		{/if}
	</div>

	<!-- Progress Info -->
	<div class="progress-info space-y-3">
		<div class="flex justify-between items-center mb-2">
			<span class="text-sm font-medium text-gray-700 flex items-center gap-1">
				<TrendingUp class="w-4 h-4" />
				Progress
			</span>
			<span class="text-lg font-bold gradient-text">{treeState.progressPercentage}%</span>
		</div>
		<div class="progress-bar bg-gray-200 rounded-full h-3 mb-2 overflow-hidden shadow-inner">
			<div
				class="progress-fill bg-gradient-to-r from-green-400 via-green-500 to-green-600 h-3 rounded-full transition-all duration-500 ease-out shadow-md"
				style="width: {treeState.progressPercentage}%"
			></div>
		</div>
		<div class="flex justify-between items-center text-xs">
			<p class="text-gray-600 font-medium">
				{treeState.totalHours.toFixed(1)}h / {goal.targetHours}h
			</p>
			{#if treeState.isComplete}
				<span class="px-2 py-1 bg-green-100 text-green-700 rounded-full font-semibold flex items-center gap-1">
					<Award class="w-3 h-3" />
					Complete!
				</span>
			{/if}
		</div>
		<div
			class="milestone-badge px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200"
		>
			<p class="text-sm font-semibold text-green-700 flex items-center gap-2">
				<Award class="w-4 h-4" />
				{treeState.currentMilestone}
			</p>
			{#if !treeState.isComplete}
				<p class="text-xs text-gray-500 mt-1">
					Next: {treeState.nextMilestone} ({Math.ceil(treeState.minutesToNextMilestone / 60)}h away)
				</p>
			{/if}
		</div>
	</div>
</div>

<style>
	.skill-tree-card {
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.skill-tree-card:hover {
		transform: translateY(-4px) scale(1.02);
	}

	/* Enhanced tree part animations */
	.trunk {
		transform-origin: bottom;
	}

	.branch {
		transform-origin: left;
	}

	.leaf {
		transform-origin: center;
	}
</style>
