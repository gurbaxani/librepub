<script lang="ts">
	const featuredBooks = [
		{
			title: 'The Silent Pulse',
			author: 'Elena Marchetti',
			format: 'epub · mobi · pdf',
			coverColor: 'oklch(0.35 0.08 30)'
		},
		{
			title: 'Orchid & Flame',
			author: 'Darius Kwan',
			format: 'epub · mobi · pdf',
			coverColor: 'oklch(0.4 0.06 170)'
		},
		{
			title: 'Concrete Rivers',
			author: 'Samira Osei',
			format: 'epub · mobi',
			coverColor: 'oklch(0.3 0.04 260)'
		},
		{
			title: 'The Cartographer\'s Dream',
			author: 'Henrik Lindqvist',
			format: 'epub · mobi · pdf',
			coverColor: 'oklch(0.42 0.07 55)'
		}
	];

	const benefits = [
		{
			title: 'Own Your Audience',
			desc: 'Built-in email lists and distribution tools. Your readers are yours — not the platform\'s.'
		},
		{
			title: 'Open Formats',
			desc: 'Publish once to mobi, epub, and PDF. Your readers choose what works for their device.'
		},
		{
			title: 'Fair Pricing',
			desc: 'Set a suggested price or let readers pay what they want. No gatekeepers, no minimums.'
		},
		{
			title: 'DRM-Free',
			desc: 'No locks, no licenses, no restrictions. Your books belong to your readers.'
		}
	];
</script>

<!-- Hero -->
<section class="bg-bg">
	<div class="mx-auto flex max-w-(--container-content) flex-col items-center px-6 py-20 text-center sm:px-8 sm:py-28 lg:py-36">
		<h1 class="font-body text-balance text-4xl leading-tight font-bold text-ink sm:text-5xl lg:text-6xl">
			Read online, on any device.
			<br />
			<span class="text-accent">Perfectly in sync.</span>
		</h1>
		<p class="prose mt-6 text-center text-lg text-ink sm:text-xl">
			Open a book in your browser, pick up where you left off on another device.
			No downloads, no transfers, no fuss. Download to mobi, epub, or PDF whenever you need offline reading.
		</p>
		<div class="mt-10 flex flex-col items-center gap-4 sm:flex-row">
			<a href="/browse" class="btn btn-primary text-base px-8 py-3">
				Start Reading
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
			</a>
			<a href="/for-authors" class="btn btn-secondary text-base px-8 py-3">
				Publish Your Work
			</a>
		</div>
		<p class="mt-8 text-sm text-muted font-ui">
			Free and open source &middot; No account needed to read &middot; Pay what you want
		</p>
	</div>
</section>

<!-- Featured Books -->
<section class="bg-surface">
	<div class="mx-auto max-w-(--container-content) px-6 py-section-sm sm:px-8 sm:py-section">
		<h2 class="font-body text-balance text-2xl font-semibold text-ink sm:text-3xl">Featured books</h2>
		<p class="mt-2 text-ink max-w-lg text-pretty">
			Hand-picked titles from independent authors. Every book is available in the format you need.
		</p>
		<div class="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
			{#each featuredBooks as book}
				<article class="flex cursor-pointer flex-col">
					<div
						class="aspect-[3/4] w-full rounded-md"
						style="background-color: {book.coverColor}"
					>
						<div class="flex h-full items-end justify-between p-4">
							<span class="rounded-sm bg-black/30 px-2 py-0.5 text-xs font-semibold text-white/90 font-ui">
								Read online
							</span>
						</div>
					</div>
					<div class="mt-3">
						<h3 class="font-body text-base font-semibold leading-snug text-ink">{book.title}</h3>
						<p class="mt-0.5 text-sm text-muted font-ui">{book.author}</p>
						<p class="mt-1 text-xs text-muted/70 font-ui">{book.format}</p>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- How It Works -->
<section class="bg-bg">
	<div class="mx-auto max-w-(--container-content) px-6 py-section-sm sm:px-8 sm:py-section">
		<h2 class="font-body text-balance text-2xl font-semibold text-ink sm:text-3xl">How it works</h2>
		<div class="mt-12 grid gap-12 sm:grid-cols-3">
			<div>
				<div class="flex h-12 w-12 items-center justify-center rounded-md bg-accent">
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="oklch(0.97 0 0)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
				</div>
				<h3 class="mt-6 font-body text-xl font-semibold text-ink">Open and read</h3>
				<p class="mt-2 text-ink text-pretty leading-relaxed">
					Browse the marketplace, pick a book, and start reading instantly in your browser.
					No download required. Your place is saved automatically.
				</p>
			</div>
			<div>
				<div class="flex h-12 w-12 items-center justify-center rounded-md bg-accent">
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="oklch(0.97 0 0)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>
				</div>
				<h3 class="mt-6 font-body text-xl font-semibold text-ink">Switch devices</h3>
				<p class="mt-2 text-ink text-pretty leading-relaxed">
					Start on your phone during the commute, continue on your laptop at home,
					then finish on your e-reader. Your page, highlights, and bookmarks follow you everywhere.
				</p>
			</div>
			<div>
				<div class="flex h-12 w-12 items-center justify-center rounded-md bg-accent">
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="oklch(0.97 0 0)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
				</div>
				<h3 class="mt-6 font-body text-xl font-semibold text-ink">Download for offline</h3>
				<p class="mt-2 text-ink text-pretty leading-relaxed">
					Need to read offline? Download in mobi (Kindle), epub (universal), or PDF.
					Pay what you want — your contribution goes directly to the author.
				</p>
			</div>
		</div>
	</div>
</section>

<!-- For Authors -->
<section class="bg-surface">
	<div class="mx-auto max-w-(--container-content) px-6 py-section-sm sm:px-8 sm:py-section">
		<div class="sm:flex sm:items-start sm:justify-between">
			<div class="max-w-xl">
				<h2 class="font-body text-balance text-2xl font-semibold text-ink sm:text-3xl">Built for authors</h2>
				<p class="mt-2 text-ink text-pretty">
					LibrePub gives you the tools to publish, distribute, and earn from your work —
					without giving up control.
				</p>
			</div>
			<a href="/for-authors" class="btn btn-primary mt-6 sm:mt-0">
				Start Publishing
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
			</a>
		</div>
		<div class="mt-12 grid gap-8 sm:grid-cols-2">
			{#each benefits as benefit}
				<div class="rounded-md border border-line bg-bg p-6">
					<h3 class="font-ui text-base font-semibold text-ink">{benefit.title}</h3>
					<p class="mt-2 text-sm text-ink leading-relaxed">{benefit.desc}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- CTA -->
<section class="bg-bg">
	<div class="mx-auto flex max-w-(--container-content) flex-col items-center px-6 py-section-sm text-center sm:px-8 sm:py-section">
		<h2 class="font-body text-balance text-2xl font-semibold text-ink sm:text-3xl">
			Your next book is waiting
		</h2>
		<p class="mt-3 max-w-lg text-ink text-pretty">
			No account needed to read. Start now — no download, no setup, no cost.
		</p>
		<div class="mt-8 flex flex-col items-center gap-4 sm:flex-row">
			<a href="/browse" class="btn btn-primary text-base px-8 py-3">Browse Books</a>
			<a href="/sign-up" class="btn btn-secondary text-base px-8 py-3">Publish as an Author</a>
		</div>
	</div>
</section>
