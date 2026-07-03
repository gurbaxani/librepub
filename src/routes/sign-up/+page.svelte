<script lang="ts">
	import { pb } from '$lib/pocketbase';
	import { goto } from '$app/navigation';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let error = $state('');
	let loading = $state(false);

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = '';

		if (!name.trim() || !email.trim() || !password || !confirmPassword) {
			error = 'All fields are required.';
			return;
		}

		if (password !== confirmPassword) {
			error = 'Passwords do not match.';
			return;
		}

		if (password.length < 8) {
			error = 'Password must be at least 8 characters.';
			return;
		}

		loading = true;
		try {
			await pb.collection('users').create({
				email: email.trim(),
				password,
				passwordConfirm: confirmPassword,
				name: name.trim()
			});
			await pb.collection('users').authWithPassword(email.trim(), password);
			goto('/');
		} catch (err: unknown) {
			const msg = err instanceof Error ? err.message : 'Something went wrong.';
			// PocketBase returns structured errors
			if (msg.includes('validation')) {
				error = 'Invalid input. Check your email and password.';
			} else if (msg.includes('already exists')) {
				error = 'An account with this email already exists.';
			} else {
				error = msg;
			}
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>Sign Up — LibrePub</title>
</svelte:head>

<div class="bg-bg font-ui">
	<div class="mx-auto flex min-h-[calc(100vh-12rem)] max-w-sm flex-col justify-center px-6 py-16 sm:px-0">
		<div class="mb-10 text-center">
			<h1 class="font-body text-balance text-3xl font-bold text-ink">Create your account</h1>
			<p class="mt-2 text-muted">Start publishing or reading in minutes.</p>
		</div>

		<form onsubmit={handleSubmit} class="space-y-5">
			{#if error}
				<div class="flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700" role="alert">
					<i class="bi bi-exclamation-triangle-fill mt-0.5 shrink-0"></i>
					<span>{error}</span>
				</div>
			{/if}

			<div>
				<label for="name" class="mb-1.5 block text-sm font-medium text-ink">Display name</label>
				<input
					id="name"
					type="text"
					bind:value={name}
					placeholder="Your name or pen name"
					class="w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent"
					required
				/>
			</div>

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
					placeholder="At least 8 characters"
					autocomplete="new-password"
					class="w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent"
					required
				/>
			</div>

			<div>
				<label for="confirm-password" class="mb-1.5 block text-sm font-medium text-ink">Confirm password</label>
				<input
					id="confirm-password"
					type="password"
					bind:value={confirmPassword}
					placeholder="Repeat your password"
					autocomplete="new-password"
					class="w-full rounded-md border border-line bg-bg px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-muted/60 focus:border-accent focus:ring-1 focus:ring-accent"
					required
				/>
			</div>

			<button type="submit" class="btn btn-primary w-full justify-center py-2.5" disabled={loading}>
				{#if loading}
					<i class="bi bi-arrow-repeat text-base animate-spin"></i>
					Creating account…
				{:else}
					<i class="bi bi-person-plus text-base"></i>
					Create account
				{/if}
			</button>
		</form>

		<p class="mt-8 text-center text-sm text-muted">
			Already have an account?
			<a href="/login" class="font-semibold">Log in</a>
		</p>
	</div>
</div>
