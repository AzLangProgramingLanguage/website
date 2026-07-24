<script>
	import { Download, Github, Star } from '@lucide/svelte';
</script>

<section class="relative flex min-h-screen items-center justify-center px-6 py-20">
	<div
		class="absolute inset-0 bg-gradient-to-br from-red-100/30 via-transparent to-green-100/30"
	></div>
	<div
		class="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23e53e3e%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%227%22%20cy%3D%227%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"
	></div>

	<div class="relative z-10 mx-auto max-w-6xl text-center">
		<div class="mb-8">
			<h1
				class="mb-4 bg-gradient-to-r from-red-600 via-red-500 to-green-600 bg-clip-text text-7xl font-bold text-transparent md:text-9xl"
			>
				AzLang
			</h1>
			<div class="mx-auto h-1 w-32 rounded-full bg-gradient-to-r from-red-500 to-green-500"></div>
		</div>

		<h2 class="mb-6 text-2xl font-semibold text-gray-800 md:text-4xl">
			Azərbaycan Dilində Modern Proqramlaşdırma
		</h2>

		<p class="mx-auto mb-12 max-w-4xl text-lg leading-relaxed text-gray-600 md:text-xl">
			<span class="font-semibold text-red-600">Type-safe</span>,
			<span class="font-semibold text-green-600"> performanslı</span> və
			<span class="font-semibold text-blue-600"> developer dostu</span> olan modern Azərbaycan programlama
			dili. Anlaşıqlı sintaksis və güclü xüsusiyyətlərlə.
		</p>

		<div class="mb-12 flex flex-wrap justify-center gap-4">
			<span class="rounded-full bg-red-100 px-4 py-2 font-medium text-red-800">🔒 Type Safety</span>
			<span class="rounded-full bg-green-100 px-4 py-2 font-medium text-green-800"
				>⚡ Yüksək Performans</span
			>
			<span class="rounded-full bg-blue-100 px-4 py-2 font-medium text-blue-800"
				>👨‍💻 Developer Friendly</span
			>
			<span class="rounded-full bg-purple-100 px-4 py-2 font-medium text-purple-800"
				>🌟 Modern Sintaksis</span
			>
		</div>

		<div class="flex flex-col items-center justify-center gap-4 sm:flex-row">
			<a
				href="/download"
				class="flex transform cursor-pointer items-center rounded-md bg-gradient-to-r from-red-600 to-red-500 px-8 py-2 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-red-700 hover:to-red-600 hover:shadow-xl"
			>
				<Download class="mr-2 h-5 w-5" />
				Yüklə
			</a>

			<a
				target="_blank"
				href="https://github.com/AzLangProgramingLanguage/AzLang"
				class="flex transform cursor-pointer items-center rounded-md border-2 border-green-500 px-8 py-2 text-lg font-semibold text-green-600 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-green-50 hover:shadow-xl"
			>
				<Github class="mr-2 h-5 w-5" />
				GitHub
			</a>

			<a
				href="/docs"
				class="flex cursor-pointer items-center rounded-md px-8 py-2 text-lg font-semibold text-gray-600 transition-all duration-300 hover:bg-gray-200 hover:text-gray-800"
			>
				<Star class="mr-2 h-5 w-5" />
				Sənədlər
			</a>
		</div>

		<div class="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
			<div class="text-center">
				<div class="mb-2 text-3xl font-bold text-red-600">v0.0.2</div>
				<div class="text-gray-600">Beta Versiya</div>
			</div>
			<div class="text-center">
				<div class="mb-2 text-3xl font-bold text-green-600">100%</div>
				<div class="text-gray-600">Azərbaycan Dilində</div>
			</div>
			<div class="text-center">
				<div class="mb-2 text-3xl font-bold text-blue-600">∞</div>
				<div class="text-gray-600">İmkanlar</div>
			</div>
		</div>
	</div>
</section>
