<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from '$lib/components/icons/Icon.svelte';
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
	class="skill-tree-card bg-gradient-to-br from-white via-green-50/30 to-blue-50/30 rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100/50 backdrop-blur-sm animate-fade-in"
	style="animation-delay: {Math.random() * 0.2}s"
>
	<!-- Skill Name with Icon -->
	<div class="flex items-center gap-3 mb-4">
		<div class="p-2 bg-green-100 rounded-lg">
			<Icon name="target" size={24} class="text-green-600" />
		</div>
		<h3 class="text-xl font-bold text-gray-800">{goal.name}</h3>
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
			<span class="text-sm font-medium text-gray-700 flex items-center gap-1">
				<Icon name="trending-up" size={16} />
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
					<Icon name="award" size={12} />
					Complete!
				</span>
			{/if}
		</div>
		<div
			class="milestone-badge px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200"
		>
			<p class="text-sm font-semibold text-green-700 flex items-center gap-2">
				<Icon name="award" size={16} />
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
		position: relative;
		overflow: visible;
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
		inset: -20px;
		background: radial-gradient(
			ellipse at center,
			rgba(34, 197, 94, 0.15) 0%,
			rgba(34, 197, 94, 0.08) 40%,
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
</style>
