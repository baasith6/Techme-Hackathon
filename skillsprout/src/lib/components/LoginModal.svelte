<script lang="ts">
	import { authStore } from '$lib/stores/auth';
	import { createEventDispatcher } from 'svelte';
	import Icon from '$lib/components/icons/Icon.svelte';

	const dispatch = createEventDispatcher();

	let email = '';
	let password = '';
	let error = '';
	let loading = false;
	let showRegister = false;

	async function handleLogin() {
		error = '';
		loading = true;
		try {
			await authStore.login(email, password);
			dispatch('success');
			email = '';
			password = '';
		} catch (e: any) {
			error = e.message || 'Login failed. Please check your credentials.';
		} finally {
			loading = false;
		}
	}

	async function handleRegister() {
		error = '';
		loading = true;
		try {
			await authStore.register(email, password, password);
			dispatch('success');
			email = '';
			password = '';
		} catch (e: any) {
			error = e.message || 'Registration failed. Please try again.';
		} finally {
			loading = false;
		}
	}
</script>

<div class="w-full">
	<h2 class="text-3xl font-bold mb-2 text-center gradient-text">
		{showRegister ? 'Create Account' : 'Welcome Back!'}
	</h2>
	<p class="text-center text-gray-600 dark:text-gray-400 mb-6">
		{showRegister ? 'Start your learning journey' : 'Continue growing your skills'}
	</p>

	<form
		on:submit|preventDefault={showRegister ? handleRegister : handleLogin}
		class="space-y-5"
	>
		<div>
			<label for="email" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
				<Icon name="mail" size={16} />
				Email
			</label>
			<input
				type="email"
				id="email"
				bind:value={email}
				required
				class="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder-gray-400 dark:placeholder-gray-600"
				placeholder="your@email.com"
			/>
		</div>

		<div>
			<label for="password" class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2"
				><Icon name="lock" size={16} />
				Password <span class="text-gray-400 dark:text-gray-500 font-normal text-xs">(optional for demo)</span></label
			>
			<input
				type="password"
				id="password"
				bind:value={password}
				class="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder-gray-400 dark:placeholder-gray-600"
				placeholder="•••••••• (optional)"
			/>
		</div>

		{#if error}
			<div class="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800/30 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl animate-fade-in flex items-center gap-2">
				<Icon name="alert-circle" size={20} class="flex-shrink-0" />
				<p class="font-medium">{error}</p>
			</div>
		{/if}

		<button
			type="submit"
			disabled={loading}
			class="w-full btn-primary text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
		>
			{#if loading}
				<span class="flex items-center justify-center gap-2">
					<Icon name="loader-2" size={20} class="animate-spin" />
					<span>Please wait...</span>
				</span>
			{:else if showRegister}
				<span class="flex items-center justify-center gap-2">
					<Icon name="user-plus" size={20} />
					<span>Create Account</span>
				</span>
			{:else}
				<span class="flex items-center justify-center gap-2">
					<Icon name="log-in" size={20} />
					<span>Login</span>
				</span>
			{/if}
		</button>
	</form>

	<div class="mt-6 text-center">
		<button
			type="button"
			on:click={() => {
				showRegister = !showRegister;
				error = '';
			}}
			class="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium transition-colors"
		>
			{showRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
		</button>
	</div>
</div>
