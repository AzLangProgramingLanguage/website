<div class="max-w-4xl">
	<h1
		class="mb-6 bg-gradient-to-r from-red-600 via-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent"
	>
		Vaxt Ölçmə və Giriş/Çıxış
	</h1>
	<div class="space-y-6 rounded-2xl bg-white p-8 shadow-xl">
		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Vaxt Ölçmə</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> b =
					<span class="text-purple-600">vaxt_al</span>()<br />
					<span class="text-gray-500">// Bəzi əməliyyatlar</span><br />
					<span class="text-blue-600">sabit</span> c =
					<span class="text-purple-600">vaxt_al</span>()<br />
					<span class="text-blue-600">çap</span>(<span class="text-yellow-600"
						>`$&#123;c-b&#125;ms vaxt getdi`</span
					>)
				</code>
			</div>
			<p class="text-gray-700">
				<strong class="text-purple-600">vaxt_al</strong> funksiyası əməliyyatların icra müddətini ölçmək
				üçün istifadə edilir.
			</p>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Giriş və Çıxış</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">çap</span>(<span class="text-yellow-600">"Salam Dünya"</span
					>)<br />
					<span class="text-blue-600">sabit</span> ad =
					<span class="text-purple-600">giriş</span>(<span class="text-yellow-600"
						>"Adınızı girin."</span
					>)<br />
					<span class="text-blue-600">sabit</span> yas =
					<span class="text-purple-600">Ədəd</span>(<span class="text-purple-600">giriş</span>(<span
						class="text-yellow-600">"Yaşınızı girin."</span
					>))<br />
					<span class="text-blue-600">çap</span>(<span class="text-yellow-600"
						>`Mən $&#123;ad&#125; $&#123;yas&#125; yaşındayam`</span
					>)
				</code>
			</div>
			<div class="space-y-2">
				<p class="text-gray-700"><strong class="text-blue-600">çap</strong> - mətn çıxışı</p>
				<p class="text-gray-700">
					<strong class="text-purple-600">giriş</strong> - istifadəçidən mətn daxil etməyi tələb edir
				</p>
				<p class="text-gray-700">
					<strong class="text-purple-600">Ədəd</strong> - mətni rəqəmə çevirir
				</p>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Tip Çevirmə Funksiyaları</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> rəqəm_mətn =
					<span class="text-purple-600">Mətn</span>(<span class="text-green-600">123</span>)
					<span class="text-gray-500">// "123"</span><br />
					<span class="text-blue-600">sabit</span> mətn_rəqəm =
					<span class="text-purple-600">Ədəd</span>(<span class="text-yellow-600">"456"</span>)
					<span class="text-gray-500">// 456</span><br />
					<span class="text-blue-600">sabit</span> doğru_mətn =
					<span class="text-purple-600">Mətn</span>(<span class="text-purple-600">doğru</span>)
					<span class="text-gray-500">// "doğru"</span>
				</code>
			</div>
			<div class="space-y-2">
				<p class="text-gray-700">
					<strong class="text-purple-600">Mətn()</strong> - Hər hansı dəyəri mətnə çevirir
				</p>
				<p class="text-gray-700">
					<strong class="text-purple-600">Ədəd()</strong> - Mətni rəqəmə çevirir
				</p>
			</div>
		</section>
	</div>
</div>

<svelte:head>
	<title>Vaxt - AzLang</title>
	<meta name="description" content="AzLang da siyahılar" />
</svelte:head>
