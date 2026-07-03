<script lang="ts">
	import { pb } from '$lib/pocketbase';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';

		if (!email.trim() || !password) {
			error = 'Email and password are required.';
			return;
		}

		loading = true;
		try {
			await pb.collection('users').authWithPassword(email.trim(), password);
			goto('/');
		} catch (err: unknown) {
			const msg = err instanceof Error ? err.message : 'Something went wrong.';
			if (msg.includes('Failed to authenticate')) {
				error = 'Invalid email or password.';
			} else {
				error = msg;
			}
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Log In — LibrePub</title>
</svelte:head>

<div class="bg-bg font-ui">
	<div class="mx-auto flex min-h-[calc(100vh-12rem)] max-w-sm flex-col justify-center px-6 py-16 sm:px-0">
		<div class="mb-10 text-center">
			<h1 class="font-body text-balance text-3xl font-bold text-ink">Welcome back</h1>
			<p class="mt-2 text-muted">Log in to continue reading and publishing.</p>
		</div>

		<form onsubmit={handleSubmit} class="space-y-5">
			{#if error}
				<div class="flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700" role="alert">
					<i class="bi bi-exclamation-triangle-fill mt-0.5 shrink-0"></i>
					<span>{error}</span>
				</div>
			{/if}

			<div>
				<label for="email" class="mb-1.5 block text-sm font-medium text-ink">Email</label>
				<input
					id="email"
					type="email"
					bind:value={email}
					placeholder="you@example.com"
					autocomplete="email"
					class="w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent"
					required
				/>
			</div>

			<div>
				<label for="password" class="mb-1.5 block text-sm font-medium text-ink">Password</label>
				<input
					id="password"
					type="password"
					bind:value={password}
					placeholder="Your password"
					autocomplete="current-password"
					class="w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent"
					required
				/>
			</div>

			<button type="submit" class="btn btn-primary w-full justify-center py-2.5" disabled={loading}>
				{#if loading}
					<i class="bi bi-arrow-repeat text-base animate-spin"></i>
					Logging in…
				{:else}
					<i class="bi bi-box-arrow-in-right text-base"></i>
					Log in
				{/if}
			</button>
		</form>

		<p class="mt-8 text-center text-sm text-muted">
			Don't have an account?
			<a href="/sign-up" class="font-semibold">Sign up</a>
		</p>
	</div>
</div>
