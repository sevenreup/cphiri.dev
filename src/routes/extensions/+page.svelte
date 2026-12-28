<script lang="ts">
	import { extensions } from '$lib/data/extensions';
	import { Check, Copy, Plus } from 'lucide-svelte';

	const storeUrl = 'https://raw.githubusercontent.com/sevenreup/extensions-source/repo/index.json';
	const addStoreLink = `mihon://extension-store?url=${encodeURIComponent(storeUrl)}`;

	let copied = $state(false);

	async function copyStoreUrl() {
		await navigator.clipboard.writeText(storeUrl);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<div class="container">
	<div class="max-w-3xl mx-auto flex flex-col gap-12">
		<header class="flex flex-col gap-4 mt-16">
			<h1 class="text-4xl md:text-6xl font-bold">Extensions</h1>
			<p class="text-base-content/70 font-light md:text-lg xl:text-2xl">
				My own extensions for Mihon and Komikku on Android. Add my store once to install any of
				them.
			</p>
		</header>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-medium">Available extensions</h2>
			<ul class="flex flex-col gap-3">
				{#each extensions as extension}
					<li class="flex items-center gap-4 p-4 rounded-lg bg-base-200">
						<img src={extension.image} alt="" class="w-14 h-14" />
						<div>
							<h3 class="text-xl font-semibold">{extension.name}</h3>
							<p>{extension.description}</p>
							<p class="flex gap-4 mt-1 text-sm">
								<a class="link" href={extension.url} target="_blank" rel="noopener">Website</a>
								<a class="link" href={extension.github} target="_blank" rel="noopener"
									>Source code</a
								>
							</p>
						</div>
					</li>
				{/each}
			</ul>
		</section>

		<section class="flex flex-col gap-6">
			<h2 class="text-2xl font-medium">Set up</h2>
			<p>
				The steps are the same in both apps. Install the latest version of
				<a class="link" href="https://mihon.app" target="_blank" rel="noopener">Mihon</a> or
				<a class="link" href="https://komikku-app.github.io" target="_blank" rel="noopener"
					>Komikku</a
				>, then open this page on the same device.
			</p>
			<ol class="list-decimal pl-6 flex flex-col gap-8">
				<li class="pl-2">
					<h3 class="text-xl font-semibold">Add my extension store</h3>
					<p class="mt-1">
						Tap the button and confirm in the app. If you have both apps, Android asks which one to
						use.
					</p>
					<a class="btn btn-primary my-4" href={addStoreLink}><Plus /> Add to Mihon or Komikku</a>
					<p>
						If nothing opens, go to <strong>Settings → Browse → Extension stores</strong> in the app,
						add a store and paste this address:
					</p>
					<div class="flex items-center gap-2 mt-3 p-2 pl-4 rounded-lg bg-base-200">
						<code class="text-sm break-all grow">{storeUrl}</code>
						<button class="btn btn-ghost btn-sm" onclick={copyStoreUrl}>
							{#if copied}<Check size={16} />{:else}<Copy size={16} />{/if}
							<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
						</button>
					</div>
				</li>
				<li class="pl-2">
					<h3 class="text-xl font-semibold">Install an extension</h3>
					<p class="mt-1">
						Go to <strong>Browse → Extensions</strong>, find the one you want and tap
						<strong>Install</strong>. If it isn't listed, refresh the list and check that its
						language is turned on in the filter. Android may ask you to allow installs from the app.
					</p>
				</li>
				<li class="pl-2">
					<h3 class="text-xl font-semibold">Start reading</h3>
					<p class="mt-1">
						Go to <strong>Browse → Sources</strong> and open the source you installed.
					</p>
				</li>
			</ol>
		</section>

		<section class="flex flex-col gap-4">
			<h2 class="text-2xl font-medium">If something goes wrong</h2>
			<p>
				If a chapter says it is locked, open the comic in WebView from the app, log in to the
				website, then try again. For anything else, check that the website itself works, then
				<a class="link" href="https://github.com/sevenreup" target="_blank" rel="noopener"
					>contact me on GitHub</a
				>.
			</p>
		</section>

		<section class="flex flex-col gap-4 border-t border-base-300 pt-6">
			<h2 class="text-2xl font-medium">Disclaimer</h2>
			<p>
				I don't own any of the content available through these extensions, and I don't host it. All
				comics, artwork and trademarks belong to their respective owners.
			</p>
			<p>
				If you own a website or its content and want an extension taken down,
				<a class="link" href="https://github.com/sevenreup" target="_blank" rel="noopener"
					>contact me on GitHub</a
				>.
			</p>
			<p>
				I maintain these extensions myself. They aren't made or supported by Mihon, Komikku or
				Keiyoushi.
			</p>
		</section>
	</div>
</div>
