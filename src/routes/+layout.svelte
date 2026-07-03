<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>LibrePub — Read online. On any device. In sync.</title>
	<meta name="description" content="Read any book online, on any device, perfectly in sync. No downloads needed. A free and open marketplace where authors publish and readers pay what they want." />
</svelte:head>

<!-- Nav -->
<nav class="border-b border-line bg-bg font-ui">
	<div class="mx-auto flex max-w-(--container-content) items-center justify-between px-6 py-4 sm:px-8">
		<a href="/" class="flex items-center gap-2 text-lg font-bold no-underline text-ink hover:text-ink">
			<i class="bi bi-book text-xl leading-none"></i>
			LibrePub
		</a>
		<div class="flex items-center gap-6">
			<a href="/browse" class="inline-flex items-center gap-1.5 text-sm font-medium text-muted no-underline hover:text-ink"><i class="bi bi-grid text-xs"></i>Browse</a>
			<a href="/for-authors" class="inline-flex items-center gap-1.5 text-sm font-medium text-muted no-underline hover:text-ink"><i class="bi bi-pencil-square text-xs"></i>For Authors</a>
			<a href="/about" class="inline-flex items-center gap-1.5 text-sm font-medium text-muted no-underline hover:text-ink"><i class="bi bi-info-circle text-xs"></i>About</a>
			<a href="/login" class="inline-flex items-center gap-1.5 text-sm font-medium text-muted no-underline hover:text-ink"><i class="bi bi-box-arrow-in-right text-xs"></i>Log in</a>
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
				<i class="bi bi-book text-lg leading-none"></i>
				LibrePub
			</a>
			<p class="mt-3 text-sm text-muted max-w-xs text-pretty">
				Read online, on any device, perfectly in sync. A free marketplace where authors publish and readers pay what they want.
			</p>
		</div>
		<div>
			<h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">For Readers</h3>
			<ul class="space-y-2 text-sm">
				<li><a href="/browse" class="inline-flex items-center gap-1.5 text-muted no-underline hover:text-ink"><i class="bi bi-book text-xs"></i>Browse Books</a></li>
				<li><a href="/how-it-works" class="inline-flex items-center gap-1.5 text-muted no-underline hover:text-ink"><i class="bi bi-question-circle text-xs"></i>How It Works</a></li>
				<li><a href="/faq" class="inline-flex items-center gap-1.5 text-muted no-underline hover:text-ink"><i class="bi bi-info-circle text-xs"></i>FAQ</a></li>
			</ul>
		</div>
		<div>
			<h3 class="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">For Authors</h3>
			<ul class="space-y-2 text-sm">
				<li><a href="/for-authors" class="inline-flex items-center gap-1.5 text-muted no-underline hover:text-ink"><i class="bi bi-pencil-square text-xs"></i>Publish Your Work</a></li>
				<li><a href="/formats" class="inline-flex items-center gap-1.5 text-muted no-underline hover:text-ink"><i class="bi bi-file-earmark text-xs"></i>Formats &amp; Tools</a></li>
				<li><a href="https://github.com/radxa/librepub" class="inline-flex items-center gap-1.5 text-muted no-underline hover:text-ink"><i class="bi bi-github text-xs"></i>GitHub</a></li>
			</ul>
		</div>
	</div>
	<div class="border-t border-line px-6 py-4 sm:px-8">
		<p class="text-center text-xs text-muted/60 font-ui">
			LibrePub is free and open source software. Distributed under the MIT License.
		</p>
	</div>
</footer>
