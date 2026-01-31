<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import Icon from '$lib/components/icons/Icon.svelte';
	import type { Goal, CustomMilestone, Topic } from '$lib/utils/growthCalculator';

	export let goal: Goal;

	const dispatch = createEventDispatcher();

	let milestones: CustomMilestone[] = goal.milestones ? [...goal.milestones] : [];
	let editingMilestoneIndex: number | null = null;
	let editingMilestoneName = '';
	let editingTopics: string[] = [];
	let error = '';

	function startEditMilestone(index: number) {
		editingMilestoneIndex = index;
		const milestone = milestones[index];
		editingMilestoneName = milestone.name;
		editingTopics = milestone.topics.map((t) => t.name);
	}

	function saveMilestoneEdit() {
		if (editingMilestoneIndex === null) return;
		if (!editingMilestoneName.trim()) {
			error = 'Milestone name is required';
			return;
		}

		milestones[editingMilestoneIndex] = {
			...milestones[editingMilestoneIndex],
			name: editingMilestoneName.trim(),
			topics: editingTopics
				.filter((t) => t.trim())
				.map((t, index) => {
					const existingTopic = milestones[editingMilestoneIndex].topics[index];
					return {
						id: existingTopic?.id || Date.now().toString() + index,
						name: t.trim(),
						completed: existingTopic?.completed || false,
						completedAt: existingTopic?.completedAt
					};
				})
		};

		cancelEdit();
	}

	function cancelEdit() {
		editingMilestoneIndex = null;
		editingMilestoneName = '';
		editingTopics = [];
		error = '';
	}

	function addTopic() {
		editingTopics = [...editingTopics, ''];
	}

	function removeTopic(index: number) {
		editingTopics = editingTopics.filter((_, i) => i !== index);
	}

	function addMilestone() {
		milestones = [
			...milestones,
			{
				id: Date.now().toString(),
				name: 'New Milestone',
				order: milestones.length,
				topics: [],
				completed: false
			}
		];
		startEditMilestone(milestones.length - 1);
	}

	function deleteMilestone(index: number) {
		milestones = milestones.filter((_, i) => i !== index).map((m, i) => ({ ...m, order: i }));
	}

	function handleSave() {
		dispatch('saved', {
			goalId: goal.id,
			milestones: milestones
		});
		dispatch('close');
	}

	function handleClose() {
		dispatch('close');
	}
</script>

<div
	class="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in overflow-y-auto"
	on:click={handleClose}
	role="button"
	tabindex="0"
	on:keydown={(e) => e.key === 'Escape' && handleClose()}
>
	<div
		class="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full animate-scale-in border border-gray-100 my-8 max-h-[90vh] overflow-y-auto"
		on:click|stopPropagation
		role="dialog"
		aria-modal="true"
	>
		<div class="flex justify-between items-center mb-6">
			<div class="flex items-center gap-3">
				<div class="p-2 bg-blue-100 rounded-lg">
					<Icon name="edit" size={24} class="text-blue-600" />
				</div>
				<h2 class="text-3xl font-bold gradient-text">Edit Milestones</h2>
			</div>
			<button
				on:click={handleClose}
				class="text-gray-400 hover:text-gray-600 transition-colors hover:bg-gray-100 rounded-full w-10 h-10 flex items-center justify-center"
				aria-label="Close"
			>
				<Icon name="x" size={24} />
			</button>
		</div>

		<div class="space-y-4">
			<div class="flex justify-between items-center">
				<h3 class="text-lg font-semibold text-gray-800">Milestones & Topics</h3>
				<button type="button" on:click={addMilestone} class="btn-secondary text-sm">
					<Icon name="plus" size={16} class="inline mr-1" />
					Add Milestone
				</button>
			</div>

			{#if milestones.length === 0}
				<p class="text-sm text-gray-500 text-center py-4">
					Click "Add Milestone" to create your first milestone
				</p>
			{/if}

			<div class="space-y-4 max-h-96 overflow-y-auto border-2 border-gray-200 rounded-xl p-4">
				{#each milestones as milestone, index (milestone.id)}
					<div class="bg-gray-50 rounded-lg p-4 border border-gray-200">
						{#if editingMilestoneIndex === index}
							<!-- Edit Mode -->
							<div class="space-y-3">
								<input
									type="text"
									bind:value={editingMilestoneName}
									class="w-full px-3 py-2 border-2 border-blue-300 rounded-lg font-semibold"
									placeholder="Milestone name"
								/>
								<div class="space-y-2">
									<div class="flex justify-between items-center">
										<span class="text-sm font-medium text-gray-700">Topics:</span>
										<button type="button" on:click={addTopic} class="text-xs btn-secondary px-2 py-1">
											+ Add Topic
										</button>
									</div>
									{#each editingTopics as topic, tIndex}
										<div class="flex gap-2">
											<input
												type="text"
												bind:value={editingTopics[tIndex]}
												class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
												placeholder="Topic name"
											/>
											<button
												type="button"
												on:click={() => removeTopic(tIndex)}
												class="text-red-500 hover:text-red-700 px-2"
											>
												<Icon name="x" size={16} />
											</button>
										</div>
									{/each}
								</div>
								<div class="flex gap-2">
									<button type="button" on:click={saveMilestoneEdit} class="btn-primary text-sm px-4 py-2">
										Save
									</button>
									<button type="button" on:click={cancelEdit} class="btn-secondary text-sm px-4 py-2">
										Cancel
									</button>
								</div>
							</div>
						{:else}
							<!-- View Mode -->
							<div class="space-y-2">
								<div class="flex justify-between items-center">
									<div class="flex items-center gap-2">
										<input
											type="checkbox"
											checked={milestone.completed}
											class="w-4 h-4 text-green-600 rounded"
											disabled
										/>
										<h4 class="font-semibold text-gray-800">{milestone.name}</h4>
										<span class="text-xs text-gray-500">
											({milestone.topics.filter((t) => t.completed).length}/{milestone.topics.length})
										</span>
									</div>
									<div class="flex gap-2">
										<button
											type="button"
											on:click={() => startEditMilestone(index)}
											class="text-blue-600 hover:text-blue-800"
										>
											<Icon name="edit" size={16} />
										</button>
										<button
											type="button"
											on:click={() => deleteMilestone(index)}
											class="text-red-600 hover:text-red-800"
										>
											<Icon name="trash-2" size={16} />
										</button>
									</div>
								</div>
								<ul class="list-disc list-inside text-sm text-gray-600 space-y-1 ml-6">
									{#each milestone.topics as topic}
										<li class={topic.completed ? 'line-through text-gray-400' : ''}>
											{topic.name}
										</li>
									{/each}
								</ul>
							</div>
						{/if}
					</div>
				{/each}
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
				<button type="button" on:click={handleSave} class="flex-1 btn-primary flex items-center justify-center gap-2">
					<Icon name="save" size={16} />
					Save Changes
				</button>
			</div>
		</div>
	</div>
</div>

