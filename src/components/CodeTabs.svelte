<script lang="ts">
	import type { CodeExamples, ActiveTab } from './types';

	export let examples: CodeExamples;
	export let activeTab: ActiveTab;

	// Yeni yaklaşım: Callback prop olarak tanımla
	export let onTabChange: (tab: ActiveTab) => void;

	function selectTab(tab: ActiveTab) {
		onTabChange?.(tab); // Optional chaining ile güvenli çağrı
	}
</script>

<div class="mb-4 flex gap-2">
	{#each Object.entries(examples) as [key, example]}
		<button
			class="cursor-pointer rounded-xl px-3 py-2 text-sm {activeTab === key
				? 'bg-gradient-to-r from-red-600 to-green-600 text-white'
				: 'border border-gray-300 text-gray-700 hover:bg-gray-100'}"
			on:click={() => selectTab(key as ActiveTab)}
		>
			{example.title}
		</button>
	{/each}
</div>
