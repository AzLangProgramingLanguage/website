<script lang="ts">
	import { Copy, Play } from '@lucide/svelte';
	import type { ActiveTab } from './types';

	export let code: string;
	export let activeTab: ActiveTab;
	export let highlight: string | undefined;

	let copied: boolean = false;

	function handleCopy() {
		if (navigator.clipboard) {
			navigator.clipboard.writeText(code);
			copied = true; // Svelte automatically re-renders when a top-level variable is reassigned
			setTimeout(() => {
				copied = false;
			}, 2000);
		} else {
			console.warn('Clipboard API not supported.');
		}
	}

	console.log(code);
</script>

<div class="relative overflow-hidden rounded-md border border-gray-800 shadow-2xl">
	<div
		class="flex items-center justify-between bg-gradient-to-r from-gray-800 to-gray-900 px-4 py-3 text-white"
	>
		<div class="font-mono text-lg">📄 {activeTab}.az</div>
		<div class="flex gap-2 p-2">
			<button
				on:click={handleCopy}
				class="full-center gap-2 space-x-6 rounded px-2 py-1 text-sm text-white transition hover:bg-white/20"
			>
				<Copy class="mr-1 inline h-4 w-4" />
				{copied ? 'Kopyalandı!' : 'Kopyala'}
			</button>
			<button
				on:click={() => alert('Çox yaxında')}
				class="full-center gap-2 rounded px-2 py-1 text-sm text-white transition hover:bg-white/20"
			>
				<Play class="mr-1 inline h-4 w-4" />
				İcra Et
			</button>
		</div>
	</div>
	<div class="overflow-x-auto bg-gray-900 p-6 text-sm leading-relaxed text-gray-100">
		<pre class="whitespace-pre-wrap">
        {#if highlight}
				{@html highlight}
			{:else}
				{code}
			{/if}
      </pre>
	</div>
</div>
