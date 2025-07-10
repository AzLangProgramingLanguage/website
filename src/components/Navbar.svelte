<script lang="ts">
	import { BookOpen, GraduationCap, FileText, Info, Download, Presentation } from '@lucide/svelte';
	import { onMount } from 'svelte';

	let isMobileOpen = false;
</script>

<header
	class="sticky top-0 z-[60] border-b border-gray-200/50 bg-white/80 shadow-sm backdrop-blur-md"
>
	<div class="mx-auto max-w-7xl px-6 py-4">
		<div class="flex items-center justify-between">
			<!-- Logo -->
			<a href="/" class="flex items-center space-x-2">
				<h1
					class="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-2xl font-bold text-transparent"
				>
					AzLang
				</h1>
			</a>

			<!-- Desktop Nav -->
			<nav
				class="text-md hidden items-center space-x-6 font-medium text-black md:flex dark:text-black [&>a]:rounded-lg [&>a]:p-2 [&>a]:px-4 [&>a]:hover:bg-gray-100"
			>
				<a href="/docs" class="flex items-center transition-colors">
					<BookOpen class="mr-2 h-4 w-4" />
					Sənədlər
				</a>
				<a href="/tutorials" class="flex items-center transition-colors">
					<GraduationCap class="mr-2 h-4 w-4" />
					Dərslər
				</a>
				<a href="/blogs" class="flex items-center transition-colors">
					<FileText class="mr-2 h-4 w-4" />
					Bloq
				</a>
				<a
					target="_blank"
					href="https://azlangpresent.netlify.app/"
					class="flex items-center transition-colors"
				>
					<Presentation class="mr-2 h-4 w-4" />
					Slayd
				</a>
				<a href="/about" class="flex items-center transition-colors">
					<Info class="mr-2 h-4 w-4" />
					Haqqımızda
				</a>
			</nav>

			<!-- CTA + Mobile Toggle -->
			<div class="flex items-center space-x-4">
				<a
					href="/download"
					class="flex items-center rounded-md bg-gradient-to-r from-red-600 to-green-600 px-3 py-1.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:from-red-700 hover:to-green-700 hover:shadow-xl"
				>
					<Download class="mr-2 h-4 w-4" />
					Yüklə
				</a>

				<!-- Mobile Toggle Button -->
				<button
					on:click={() => (isMobileOpen = !isMobileOpen)}
					class="rounded-lg p-2 transition-colors hover:bg-gray-100 md:hidden"
					aria-label="Mobil menyu"
				>
					<div class="flex h-6 w-6 flex-col justify-center space-y-1">
						<div class="h-0.5 w-full bg-gray-600"></div>
						<div class="h-0.5 w-full bg-gray-600"></div>
						<div class="h-0.5 w-full bg-gray-600"></div>
					</div>
				</button>
			</div>
		</div>

		<!-- Mobile Nav -->
		{#if isMobileOpen}
			<div class="mt-4 border-t border-gray-200 pt-4 md:hidden">
				<nav class="flex flex-col space-y-2">
					<a
						href="/docs"
						class="flex items-center rounded-lg p-2 transition-colors hover:bg-gray-100"
					>
						<BookOpen class="mr-3 h-4 w-4 text-gray-600" />
						<span class="text-gray-700">Sənədlər</span>
					</a>
					<a
						href="/tutorials"
						class="flex items-center rounded-lg p-2 transition-colors hover:bg-gray-100"
					>
						<GraduationCap class="mr-3 h-4 w-4 text-gray-600" />
						<span class="text-gray-700">Dərslər</span>
					</a>
					<a
						href="/blog"
						class="flex items-center rounded-lg p-2 transition-colors hover:bg-gray-100"
					>
						<FileText class="mr-3 h-4 w-4 text-gray-600" />
						<span class="text-gray-700">Bloq</span>
					</a>
					<a
						href="/about"
						class="flex items-center rounded-lg p-2 transition-colors hover:bg-gray-100"
					>
						<Info class="mr-3 h-4 w-4 text-gray-600" />
						<span class="text-gray-700">Haqqımızda</span>
					</a>
				</nav>
			</div>
		{/if}
	</div>
</header>
