<script lang="ts">
	import { tarixFormatla } from '$lib';
	import type { PageProps } from './$types';

	import Loader from '$lib/Loader.svelte'; // animasiyalı loader komponenti
	let { data }: PageProps = $props();
</script>

<div class="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
	<h1
		class=" bg-gradient-to-r from-red-600 to-green-600 bg-clip-text pt-8 pb-4 text-center text-3xl font-bold text-transparent md:text-6xl"
	>
		AzLang Yenilikləri
	</h1>

	<main class="mx-auto max-w-4xl px-6 py-16">
		{#await data}
			<Loader />
		{:then blogs}
			{#if blogs.data.length === 0}
				<p class="text-center text-lg text-gray-600">Heç bir blog tapılmadı.</p>
			{:else}
				{#each blogs.data as blog}
					<div class="mb-8 rounded-lg bg-white shadow-lg transition duration-300 hover:shadow-xl">
						<div
							class="rounded-b-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-6"
						>
							<h3 class="mb-2 text-xl font-semibold text-gray-800">🔄 {blog.title}</h3>
							<p class="mb-4 text-gray-600">{blog.description}</p>
							<div class="flex items-center justify-between">
								<span class="text-sm text-gray-500">
									{tarixFormatla(blog.createdAt)}
								</span>
								<a href="/blogs/{blog.slug}">
									<button
										class="inline-flex items-center rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-100"
									>
										Oxu
										<svg
											xmlns="http://www.w3.org/2000/svg"
											class="ml-2 h-4 w-4"
											fill="none"
											viewBox="0 0 24 24"
											stroke="currentColor"
										>
											<path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
										</svg>
									</button>
								</a>
							</div>
						</div>
					</div>
				{/each}
			{/if}
		{/await}
	</main>
</div>

<svelte:head>
	<title>Bloglar - AzLang</title>
	<meta
		name="description"
		content="AzLang dilinin yenilikləri, dəyişiklikləri, gələcək planları və Azərbaycan dilində proqramlaşdırma ilə əlaqəli son xəbərlər"
	/>
</svelte:head>
