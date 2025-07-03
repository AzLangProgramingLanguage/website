<script lang="ts">
	import { tarixFormatla } from '$lib';
	import Navbar from '../../../components/Navbar.svelte';
	import type { PageData } from './$types';

	export let data: PageData;

	const blog = data.data;
	const publishDate = tarixFormatla(blog[0].createdAt);
	const author = 'AzLang Development Team';
</script>

<div class="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
	<!-- Blog Content -->
	<main class="mx-auto max-w-4xl px-6 py-12">
		<article class="overflow-hidden rounded-lg bg-white shadow-lg">
			<!-- Blog Header -->
			<section class="pb-8">
				<div
					class="r relative mb-6 flex h-64 w-full items-center justify-center overflow-hidden bg-gradient-to-r from-blue-900 to-purple-800"
				>
					<div class="absolute inset-0 bg-black/50"></div>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="z-10 h-24 w-24 text-green-400"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						stroke-width="1.5"
					>
						<path stroke-linecap="round" stroke-linejoin="round" d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
					</svg>
					<div class="absolute bottom-4 left-4 z-10 text-white">
						<h2 class="text-2xl font-bold">{blog[0].titleImage}</h2>
						<p class="text-gray-300">{blog[0].titleImageAlt}</p>
					</div>
				</div>

				<div class="p-6">
					<h2 class="mb-4 text-4xl font-bold text-gray-800">
						{blog[0].title}
					</h2>
					<div class="flex items-center gap-6 text-gray-600">
						<div class="flex items-center gap-2">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-4 w-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2v-7H3v7a2 2 0 002 2z"
								/>
							</svg>
							<span>{publishDate}</span>
						</div>
						<div class="flex items-center gap-2">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								class="h-4 w-4"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									d="M5.121 17.804A9.003 9.003 0 1118.879 6.196M12 12v.01"
								/>
							</svg>
							<span>{author}</span>
						</div>
					</div>
				</div>
			</section>
			{@html blog[0].content}
		</article>
	</main>
</div>

<svelte:head>
	<title>{blog[0].title}</title>
	<meta name="description" content={blog[0].description} />
</svelte:head>
