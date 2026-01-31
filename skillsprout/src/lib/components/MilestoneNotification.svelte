<script lang="ts">
	import { onMount } from 'svelte';
	import { createEventDispatcher } from 'svelte';
	import Icon from '$lib/components/icons/Icon.svelte';

	export let milestoneName: string;
	export let autoDismiss: number = 5000;

	const dispatch = createEventDispatcher();

	onMount(() => {
		if (autoDismiss > 0) {
			const timer = setTimeout(() => {
				dispatch('dismiss');
			}, autoDismiss);
			return () => clearTimeout(timer);
		}
	});

	function handleDismiss() {
		dispatch('dismiss');
	}
</script>

<div
	class="fixed top-6 right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-6 rounded-2xl shadow-2xl z-50 animate-slide-in border-2 border-green-400 max-w-sm"
	role="alert"
>
	<div class="flex items-start gap-4">
		<div class="p-2 bg-white/20 rounded-full animate-bounce-slow">
			<Icon name="award" size={32} />
		</div>
		<div class="flex-1">
			<p class="font-bold text-lg mb-1">Milestone Unlocked!</p>
			<p class="text-sm opacity-90">{milestoneName}</p>
		</div>
		<button
			on:click={handleDismiss}
			class="text-white/80 hover:text-white transition-colors hover:bg-white/20 rounded-full w-8 h-8 flex items-center justify-center"
			aria-label="Dismiss"
		>
			<Icon name="x" size={20} />
		</button>
	</div>
	<div class="mt-3 pt-3 border-t border-white/20 flex items-center gap-2">
		<Icon name="tree-pine" size={16} />
		<p class="text-xs opacity-75">Keep going! Your tree is growing!</p>
	</div>
</div>

<style>
	@keyframes slide-in {
		from {
			transform: translateX(120%);
			opacity: 0;
		}
		to {
			transform: translateX(0);
			opacity: 1;
		}
	}

	.animate-slide-in {
		animation: slide-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
</style>
