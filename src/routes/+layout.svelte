<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>LibrePub — Read anywhere. Support authors directly.</title>
	<meta name="description" content="Read any book online, on any device, perfectly in sync. No downloads needed. A free and open marketplace where authors publish and readers pay what they want." />
</svelte:head>

<!-- Nav -->
<nav class="border-b border-line bg-bg font-ui">
	<div class="mx-auto flex max-w-(--container-content) items-center justify-between px-6 py-4 sm:px-8">
		<a href="/" class="flex items-center gap-2 text-lg font-bold no-underline text-ink hover:text-ink">
			<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19v16H6.5A2.5 2.5 0 0 0 4 20.5M4 19.5A2.5 2.5 0 0 0 6.5 22H20V6"/>
				<path d="M9 6h6M9 10h6M9 14h4"/>
			</svg>
			LibrePub
		</a>
		<div class="flex items-center gap-6">
			<a href="/browse" class="text-sm font-medium text-muted no-underline hover:text-ink">Browse</a>
			<a href="/for-authors" class="text-sm font-medium text-muted no-underline hover:text-ink">For Authors</a>
			<a href="/about" class="text-sm font-medium text-muted no-underline hover:text-ink">About</a>
			<a href="/sign-up" class="btn btn-primary hidden sm:inline-flex">
				Get Started
			</a>
		</div>
	</div>
</nav>

{@render children()}

<!-- Footer -->
<footer class="border-t border-line bg-surface font-ui">
	<div class="mx-auto grid max-w-(--container-content) gap-8 px-6 py-12 sm:px-8 sm:grid-cols-3">
		<div>
			<a href="/" class="flex items-center gap-2 text-base font-bold no-underline text-ink">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19v16H6.5A2.5 2.5 0 0 0 4 20.5M4 19.5A2.5 2.5 0 0 0 6.5 22H20V6"/>
				</svg>
				LibrePub
			</a>
			<p class="mt-3 text-sm text-muted max-w-xs text-pretty">
				Read online, on any device, perfectly in sync. A free marketplace where authors publish and readers pay what they want.
			</p>
		</div>
		<div>
			<h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">For Readers</h3>
			<ul class="space-y-2 text-sm">
				<li><a href="/browse" class="text-muted no-underline hover:text-ink">Browse Books</a></li>
				<li><a href="/how-it-works" class="text-muted no-underline hover:text-ink">How It Works</a></li>
				<li><a href="/faq" class="text-muted no-underline hover:text-ink">FAQ</a></li>
			</ul>
		</div>
		<div>
			<h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">For Authors</h3>
			<ul class="space-y-2 text-sm">
				<li><a href="/for-authors" class="text-muted no-underline hover:text-ink">Publish Your Work</a></li>
				<li><a href="/formats" class="text-muted no-underline hover:text-ink">Formats &amp; Tools</a></li>
				<li><a href="https://github.com/radxa/librepub" class="text-muted no-underline hover:text-ink">GitHub</a></li>
			</ul>
		</div>
	</div>
	<div class="border-t border-line px-6 py-4 sm:px-8">
		<p class="text-center text-xs text-muted/60 font-ui">
			LibrePub is free and open source software. Distributed under the MIT License.
		</p>
	</div>
</footer>
