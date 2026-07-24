<script>
	import { Github, Twitter, Mail } from '@lucide/svelte';
</script>

<footer class="bg-gradient-to-r from-gray-900 to-gray-800 py-16 text-white">
	<div class="mx-auto max-w-6xl px-6">
		<div class="mb-12 grid grid-cols-1 gap-8 md:grid-cols-4">
			<div class="md:col-span-2">
				<h3
					class="mb-4 bg-gradient-to-r from-red-400 to-green-400 bg-clip-text text-3xl font-bold text-transparent"
				>
					AzLang
				</h3>
				<p class="mb-6 text-lg leading-relaxed text-gray-300">
					Azərbaycan dilində yaradılmış müasir proqramlaşdırma dili. Güclü, təhlükəsiz və istifadəsi
					asan.
				</p>
				<div class="flex gap-4">
					<a
						href="https://github.com/AzLangProgramingLanguage/AzLang.git"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-md p-2 transition hover:bg-white/20"
					>
						<Github class="h-5 w-5" />
					</a>
					<a
						href="https://x.com/sebuhii313"
						target="_blank"
						rel="noopener noreferrer"
						class="rounded-md p-2 transition hover:bg-white/20"
					>
						<Twitter class="h-5 w-5" />
					</a>
					<a href="mailto:prestgg56@gmail.com" class="rounded-md p-2 transition hover:bg-white/20">
						<Mail class="h-5 w-5" />
					</a>
				</div>
			</div>

			<div>
				<h4 class="mb-4 text-lg font-semibold text-red-400">Sənədlər</h4>
				<ul class="space-y-2 text-gray-300">
					<li>
						<a href="/docs" class="transition-colors hover:text-white">Başlanğıc</a>
					</li>
					<li><a href="/docs" class="transition-colors hover:text-white">Sintaksis</a></li>
					<li>
						<a href="/docs" class="transition-colors hover:text-white">API Referansı</a>
					</li>
					<li><a href="/docs/examples" class="transition-colors hover:text-white">Nümunələr</a></li>
				</ul>
			</div>

			<div>
				<h4 class="mb-4 text-lg font-semibold text-green-400">İcma</h4>
				<ul class="space-y-2 text-gray-300">
					<li>
						<a href="https://discord.gg/azlang" class="transition-colors hover:text-white"
							>Discord</a
						>
					</li>
					<!-- 		<li><a href="#" class="transition-colors hover:text-white">Forum</a></li> -->
					<li>
						<a
							href="https://github.com/AzLangProgramingLanguage/AzLang.git"
							target="_blank"
							rel="noopener noreferrer"
							class="transition-colors hover:text-white">GitHub</a
						>
					</li>
					<li><a href="/blog" class="transition-colors hover:text-white">Blog</a></li>
				</ul>
			</div>
		</div>

		<div class="mb-12 rounded-2xl bg-gradient-to-r from-red-600/20 to-green-600/20 p-8 text-center">
			<h3 class="mb-4 text-2xl font-bold">AzLang ilə başla!</h3>
			<p class="mb-6 text-gray-300">Doğma dildə proqramlaşdırmanın zövqünü yaşa</p>
			<div class="flex flex-col justify-center gap-4 sm:flex-row">
				<button
					class="flex transform cursor-pointer items-center rounded-md bg-gradient-to-r from-red-600 to-red-500 px-8 py-2 text-lg text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-red-700 hover:to-red-600 hover:shadow-xl"
				>
					İndi Başla
				</button>
				<button
					class="flex transform cursor-pointer items-center rounded-md bg-white px-8 py-2 text-lg text-black transition-all duration-300 hover:scale-105 hover:bg-gray-200"
				>
					Sənədləri Oxu
				</button>
			</div>
		</div>

		<div class="border-t border-white/10 pt-6 text-center text-sm text-gray-400">
			© {new Date().getFullYear()} AzLang. Bütün hüquqlar qorunur.
		</div>
	</div>
</footer>
