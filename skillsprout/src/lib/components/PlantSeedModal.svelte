<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import Icon from '$lib/components/icons/Icon.svelte';
	import { generateStudyPlan } from '$lib/utils/aiStudyPlan';
	import type { CustomMilestone, Topic } from '$lib/utils/growthCalculator';

	const dispatch = createEventDispatcher();

	let skillName = '';
	let targetHours = 40;
	let error = '';
	let useAI = true;
	let generating = false;
	let generatedMilestones: Array<{ name: string; topics: string[] }> = [];
	let customMilestones: CustomMilestone[] = [];
	let showMilestoneEditor = false;
	let editingMilestoneIndex: number | null = null;
	let editingMilestoneName = '';
	let editingTopics: string[] = [];

	function toggleMode() {
		useAI = !useAI;
		generatedMilestones = [];
		customMilestones = [];
	}

	async function generateWithAI() {
		if (!skillName.trim()) {
			error = 'Please enter a skill name first';
			return;
		}

		generating = true;
		error = '';

		try {
			const plan = await generateStudyPlan(skillName.trim());
			generatedMilestones = plan.milestones;
			showMilestoneEditor = true;
		} catch (e: any) {
			error = e.message || 'Failed to generate study plan. Please try again.';
		} finally {
			generating = false;
		}
	}

	function convertToCustomMilestones() {
		customMilestones = generatedMilestones.map((m, index) => ({
			id: Date.now().toString() + index,
			name: m.name,
			order: index,
			topics: m.topics.map((t, tIndex) => ({
				id: Date.now().toString() + index + tIndex,
				name: t,
				completed: false
			})),
			completed: false
		}));
	}

	function startEditMilestone(index: number) {
		editingMilestoneIndex = index;
		const milestone = customMilestones[index];
		editingMilestoneName = milestone.name;
		editingTopics = milestone.topics.map((t) => t.name);
	}

	function saveMilestoneEdit() {
		if (editingMilestoneIndex === null) return;
		if (!editingMilestoneName.trim()) {
			error = 'Milestone name is required';
			return;
		}

		customMilestones[editingMilestoneIndex] = {
			...customMilestones[editingMilestoneIndex],
			name: editingMilestoneName.trim(),
			topics: editingTopics
				.filter((t) => t.trim())
				.map((t, index) => ({
					id: customMilestones[editingMilestoneIndex].topics[index]?.id || Date.now().toString() + index,
					name: t.trim(),
					completed: false
				}))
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
		customMilestones = [
			...customMilestones,
			{
				id: Date.now().toString(),
				name: 'New Milestone',
				order: customMilestones.length,
				topics: [],
				completed: false
			}
		];
		startEditMilestone(customMilestones.length - 1);
	}

	function deleteMilestone(index: number) {
		customMilestones = customMilestones.filter((_, i) => i !== index).map((m, i) => ({ ...m, order: i }));
	}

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

		let milestones: CustomMilestone[] = [];

		if (useAI && generatedMilestones.length > 0) {
			if (customMilestones.length === 0) {
				convertToCustomMilestones();
			}
			milestones = customMilestones;
		} else if (!useAI && customMilestones.length > 0) {
			milestones = customMilestones;
		}

		dispatch('created', {
			name: skillName.trim(),
			targetHours: targetHours,
			milestones: milestones,
			useCustomMilestones: milestones.length > 0
		});

		// Reset
		skillName = '';
		targetHours = 40;
		generatedMilestones = [];
		customMilestones = [];
		showMilestoneEditor = false;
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
		class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-2xl w-full animate-scale-in border border-gray-100 dark:border-gray-700 my-8 max-h-[90vh] overflow-y-auto transition-colors"
		on:click|stopPropagation
		role="dialog"
		aria-modal="true"
	>
		<div class="flex justify-between items-center mb-6">
			<div class="flex items-center gap-3">
				<div class="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
					<Icon name="sprout" size={24} class="text-green-600 dark:text-green-400" />
				</div>
				<h2 class="text-3xl font-bold gradient-text">Plant New Skill</h2>
			</div>
			<button
				on:click={handleClose}
				class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center"
				aria-label="Close"
			>
				<Icon name="x" size={24} />
			</button>
		</div>

		<form on:submit|preventDefault={handleSubmit} class="space-y-5">
			<!-- Mode Toggle -->
			<div class="flex gap-2 p-1 bg-gray-100 dark:bg-gray-900 rounded-xl transition-colors">
				<button
					type="button"
					on:click={toggleMode}
					class="flex-1 px-4 py-2 rounded-lg font-medium transition-all {useAI
						? 'bg-blue-500 text-white shadow-md'
						: 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800'}"
				>
					<Icon name="sparkles" size={16} class="inline mr-2" />
					AI Generate
				</button>
				<button
					type="button"
					on:click={toggleMode}
					class="flex-1 px-4 py-2 rounded-lg font-medium transition-all {!useAI
						? 'bg-blue-500 text-white shadow-md'
						: 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800'}"
				>
					<Icon name="pen-tool" size={16} class="inline mr-2" />
					Manual
				</button>
			</div>

			<!-- Skill Name -->
			<div>
				<label for="skillName" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2"
					><Icon name="target" size={16} />
					Skill Name</label
				>
				<input
					type="text"
					id="skillName"
					bind:value={skillName}
					required
					class="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder-gray-400 dark:placeholder-gray-600"
					placeholder="e.g., React Development, Python, JavaScript"
				/>
			</div>

			<!-- Target Hours -->
			<div>
				<label for="targetHours" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2"
					><Icon name="clock" size={16} />
					Target Hours</label
				>
				<input
					type="number"
					id="targetHours"
					bind:value={targetHours}
					min="1"
					required
					class="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
				/>
				<p class="text-xs text-gray-500 dark:text-gray-400 mt-1">How many hours do you want to study this skill?</p>
			</div>

			<!-- AI Generation Section -->
			{#if useAI}
				<div class="space-y-4">
					<button
						type="button"
						on:click={generateWithAI}
						disabled={generating || !skillName.trim()}
						class="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50"
					>
						{#if generating}
							<Icon name="loader-2" size={20} class="animate-spin" />
							<span>Generating Study Plan...</span>
						{:else}
							<Icon name="sparkles" size={20} />
							<span>Generate Study Plan with AI</span>
						{/if}
					</button>

					{#if generatedMilestones.length > 0}
						<div class="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800/30 rounded-xl p-4">
							<p class="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-3 flex items-center gap-2">
								<Icon name="check-circle" size={16} />
								Study Plan Generated! Review and edit below:
							</p>
							<button
								type="button"
								on:click={() => {
									convertToCustomMilestones();
									showMilestoneEditor = true;
								}}
								class="btn-secondary text-sm"
							>
								Edit Milestones & Topics
							</button>
						</div>
					{/if}
				</div>
			{/if}

			<!-- Manual Milestone Creation -->
			{#if !useAI}
				<div class="space-y-4">
					<div class="flex justify-between items-center">
						<h3 class="text-lg font-semibold text-gray-800 dark:text-gray-200">Milestones & Topics</h3>
						<button type="button" on:click={addMilestone} class="btn-secondary text-sm">
							<Icon name="plus" size={16} class="inline mr-1" />
							Add Milestone
						</button>
					</div>

					{#if customMilestones.length === 0}
						<p class="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
							Click "Add Milestone" to create your first milestone
						</p>
					{/if}
				</div>
			{/if}

			<!-- Milestone Editor (for both AI and Manual) -->
			{#if showMilestoneEditor || (!useAI && customMilestones.length > 0)}
				<div class="space-y-4 max-h-96 overflow-y-auto border-2 border-gray-200 dark:border-gray-700 rounded-xl p-4">
					{#each customMilestones as milestone, index (milestone.id)}
						<div class="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
							{#if editingMilestoneIndex === index}
								<!-- Edit Mode -->
								<div class="space-y-3">
									<input
										type="text"
										bind:value={editingMilestoneName}
										class="w-full px-3 py-2 border-2 border-blue-300 dark:border-blue-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-lg font-semibold"
										placeholder="Milestone name"
									/>
									<div class="space-y-2">
										<div class="flex justify-between items-center">
											<span class="text-sm font-medium text-gray-700 dark:text-gray-300">Topics:</span>
											<button
												type="button"
												on:click={addTopic}
												class="text-xs btn-secondary px-2 py-1"
											>
												+ Add Topic
											</button>
										</div>
										{#each editingTopics as topic, tIndex}
											<div class="flex gap-2">
												<input
													type="text"
													bind:value={editingTopics[tIndex]}
													class="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 rounded-lg text-sm"
													placeholder="Topic name"
												/>
												<button
													type="button"
													on:click={() => removeTopic(tIndex)}
													class="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 px-2"
												>
													<Icon name="x" size={16} />
												</button>
											</div>
										{/each}
									</div>
									<div class="flex gap-2">
										<button
											type="button"
											on:click={saveMilestoneEdit}
											class="btn-primary text-sm px-4 py-2"
										>
											Save
										</button>
										<button
											type="button"
											on:click={cancelEdit}
											class="btn-secondary text-sm px-4 py-2"
										>
											Cancel
										</button>
									</div>
								</div>
							{:else}
								<!-- View Mode -->
								<div class="space-y-2">
									<div class="flex justify-between items-center">
										<h4 class="font-semibold text-gray-800 dark:text-gray-200">{milestone.name}</h4>
										<div class="flex gap-2">
											<button
												type="button"
												on:click={() => startEditMilestone(index)}
												class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
											>
												<Icon name="edit" size={16} />
											</button>
											<button
												type="button"
												on:click={() => deleteMilestone(index)}
												class="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
											>
												<Icon name="trash-2" size={16} />
											</button>
										</div>
									</div>
									<ul class="list-disc list-inside text-sm text-gray-600 dark:text-gray-400 space-y-1 ml-2">
										{#each milestone.topics as topic}
											<li>{topic.name}</li>
										{/each}
									</ul>
								</div>
							{/if}
						</div>
					{/each}
				</div>
			{/if}

			{#if error}
				<div class="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800/30 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl animate-fade-in flex items-center gap-2">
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
