<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import Icon from '$lib/components/icons/Icon.svelte';

	const dispatch = createEventDispatcher();

	let skillName = '';
	let targetHours = 40;
	let error = '';

	function handleSubmit() {
		error = '';
		if (!skillName.trim() || skillName.length < 2) {
			error = 'Skill name must be at least 2 characters';
			return;
		}
		if (targetHours <= 0) {
			error = 'Target hours must be greater than 0';
			return;
		}

		dispatch('created', {
			name: skillName.trim(),
			targetHours: targetHours
		});

		skillName = '';
		targetHours = 40;
	}

	function handleClose() {
		dispatch('close');
	}
</script>

<div
	class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in"
	on:click={handleClose}
	role="button"
	tabindex="0"
	on:keydown={(e) => e.key === 'Escape' && handleClose()}
>
	<div
		class="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-scale-in border border-gray-100"
		on:click|stopPropagation
		role="dialog"
		aria-modal="true"
	>
		<div class="flex justify-between items-center mb-6">
			<div class="flex items-center gap-3">
				<div class="p-2 bg-green-100 rounded-lg">
					<Icon name="sprout" size={24} class="text-green-600" />
				</div>
				<h2 class="text-3xl font-bold gradient-text">Plant New Skill</h2>
			</div>
			<button
				on:click={handleClose}
				class="text-gray-400 hover:text-gray-600 transition-colors hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center"
				aria-label="Close"
			>
				<Icon name="x" size={24} />
			</button>
		</div>

		<form on:submit|preventDefault={handleSubmit} class="space-y-5">
			<div>
				<label for="skillName" class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"
					><Icon name="target" size={16} />
					Skill Name</label
				>
				<input
					type="text"
					id="skillName"
					bind:value={skillName}
					required
					class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
					placeholder="e.g., React Development"
				/>
			</div>

			<div>
				<label for="targetHours" class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"
					><Icon name="clock" size={16} />
					Target Hours</label
				>
				<input
					type="number"
					id="targetHours"
					bind:value={targetHours}
					min="1"
					required
					class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
				/>
				<p class="text-xs text-gray-500 mt-1">How many hours do you want to study this skill?</p>
			</div>

			{#if error}
				<div class="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl animate-fade-in flex items-center gap-2">
					<Icon name="alert-circle" size={20} class="flex-shrink-0" />
					<p class="font-medium">{error}</p>
				</div>
			{/if}

			<div class="flex gap-3 pt-2">
				<button type="button" on:click={handleClose} class="flex-1 btn-secondary">
					Cancel
				</button>
				<button type="submit" class="flex-1 btn-primary flex items-center justify-center gap-2">
					<Icon name="sprout" size={16} />
					Plant Seed
				</button>
			</div>
		</form>
	</div>
</div>
