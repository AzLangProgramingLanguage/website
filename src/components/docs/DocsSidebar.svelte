<script lang="ts">
	import { Book, Code, Type, List, Settings, Play, Database, Clock, Menu, X } from '@lucide/svelte';
	import { onMount } from 'svelte';

	let isOpen = false;

	const menuItems = [
		{ title: 'Əsaslar', path: '/docs', icon: Book },
		{ title: 'Dəyişənlər', path: '/docs/variables', icon: Code },
		{ title: 'Mətn Tipləri', path: '/docs/text', icon: Type },
		{ title: 'Siyahılar', path: '/docs/arrays', icon: List },
		{ title: 'Funksiyalar', path: '/docs/functions', icon: Play },
		{ title: 'Şərtlər', path: '/docs/conditionals', icon: Settings },
		{ title: 'Obyektlər', path: '/docs/objects', icon: Database },
		{ title: 'Vaxt', path: '/docs/time', icon: Clock }
	];
</script>

<!-- Mobil üçün Hamburger Button -->
<div class="fixed top-20 left-4 z-50 md:hidden">
	<button
		class="flex items-center justify-center rounded-md bg-white p-2 shadow-md transition hover:bg-gray-100"
		on:click={() => (isOpen = !isOpen)}
		aria-label="Toggle menu"
	>
		{#if isOpen}
			<X class="h-5 w-5 text-gray-700" />
		{:else}
			<Menu class="h-5 w-5 text-gray-700" />
		{/if}
	</button>
</div>

<!-- Overlay (mobil üçün tünd fon) -->
{#if isOpen}
	<button
		type="button"
		class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
		on:click={() => (isOpen = false)}
		aria-label="Close menu"
	></button>
{/if}

<!-- Sidebar -->
<div
	class={`fixed top-0 left-0 z-50 h-full w-[250px] transform rounded-none border-r border-gray-200 bg-white p-4 shadow-lg transition-transform duration-300 md:static md:translate-x-0 md:rounded-2xl ${
		isOpen ? 'translate-x-0' : '-translate-x-full'
	}`}
>
	<!-- Group Label -->
	<div class="mt-10 mb-4 text-[11px] font-medium tracking-widest text-gray-400 uppercase md:mt-0">
		Sənədlər
	</div>

	<!-- Menu Items -->
	<div class="space-y-1">
		{#each menuItems as item}
			<a
				href={item.path}
				class="group flex items-center gap-3 rounded-xl px-3 py-2 text-gray-600 transition-all duration-200 hover:bg-gray-50 hover:text-gray-900"
				on:click={() => (isOpen = false)}
			>
				<svelte:component
					this={item.icon}
					class="h-4 w-4 shrink-0 text-gray-400 transition-colors duration-200 group-hover:text-gray-600"
				/>
				<span class="truncate text-sm">{item.title}</span>
			</a>
		{/each}
	</div>
</div>
