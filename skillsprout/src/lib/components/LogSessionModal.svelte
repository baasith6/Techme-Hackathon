<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import type { Goal } from '$lib/utils/growthCalculator';
	import Icon from '$lib/components/icons/Icon.svelte';

	export let goals: Goal[];

	const dispatch = createEventDispatcher();

	let selectedGoalId = goals.length > 0 ? goals[0].id : '';
	let durationMinutes = 60;
	let notes = '';
	let error = '';

	function handleSubmit() {
		error = '';
		if (!selectedGoalId) {
			error = 'Please select a skill';
			return;
		}
		if (durationMinutes <= 0) {
			error = 'Duration must be greater than 0';
			return;
		}

		dispatch('logged', {
			goalId: selectedGoalId,
			durationMinutes: durationMinutes,
			notes: notes.trim() || undefined
		});

		selectedGoalId = goals.length > 0 ? goals[0].id : '';
		durationMinutes = 60;
		notes = '';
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
				<div class="p-2 bg-blue-100 rounded-lg">
					<Icon name="pen-tool" size={24} class="text-blue-600" />
				</div>
				<h2 class="text-3xl font-bold gradient-text">Log Study Session</h2>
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
				<label for="goal" class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
					<Icon name="target" size={16} />
					Skill
				</label>
				<select
					id="goal"
					bind:value={selectedGoalId}
					required
					class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
				>
					{#each goals as goal (goal.id)}
						<option value={goal.id}>{goal.name}</option>
					{/each}
				</select>
			</div>

			<div>
				<label for="duration" class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"
					><Icon name="clock" size={16} />
					Duration (minutes)</label
				>
				<input
					type="number"
					id="duration"
					bind:value={durationMinutes}
					min="1"
					required
					class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
				/>
				<p class="text-xs text-gray-500 mt-1">
					That's {Math.round(durationMinutes / 60 * 10) / 10} hours
				</p>
			</div>

			<div>
				<label for="notes" class="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2"
					><Icon name="file-text" size={16} />
					Notes <span class="text-gray-400 font-normal">(optional)</span></label
				>
				<textarea
					id="notes"
					bind:value={notes}
					rows="3"
					class="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
					placeholder="What did you learn today?"
				></textarea>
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
					<Icon name="pen-tool" size={16} />
					Log Session
				</button>
			</div>
		</form>
	</div>
</div>
