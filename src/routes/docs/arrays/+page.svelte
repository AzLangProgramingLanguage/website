<div class="max-w-4xl">
	<h1
		class="mb-6 bg-gradient-to-r from-red-600 via-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent"
	>
		Siyahılar (Massivlər)
	</h1>
	<div class="space-y-6 rounded-2xl bg-white p-8 shadow-xl">
		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Siyahı Yaratma</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> rəqəmlər = [<span class="text-green-600">1</span
					>, <span class="text-green-600">2</span>, <span class="text-green-600">3</span>,
					<span class="text-green-600">4</span>]<br />
					<span class="text-blue-600">sabit</span> adlar = [<span class="text-yellow-600"
						>"Əli"</span
					>, <span class="text-yellow-600">"Leyla"</span>,
					<span class="text-yellow-600">"Murad"</span>]<br />
					<span class="text-blue-600">dəyişən</span> boş_siyahı = []
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Siyahı Metodları</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> a = [<span class="text-yellow-600">"Salam"</span
					>, <span class="text-yellow-600">"Xalid"</span>,
					<span class="text-yellow-600">"Test"</span>]<br />
					<span class="text-blue-600">Çap</span>(a[<span class="text-green-600">1</span>])
					<span class="text-gray-500">// "Xalid"</span><br />
					<span class="text-blue-600">Çap</span>(a.<span class="text-purple-600">uzunluq</span>())
					<span class="text-gray-500">// 3</span><br />
					<span class="text-blue-600">Çap</span>(a.<span class="text-purple-600">axtar</span>(<span
						class="text-yellow-600">"Xalid"</span
					>)) <span class="text-gray-500">// 1 (indeks)</span><br />
					<span class="text-blue-600">Çap</span>(a.<span class="text-purple-600">boşdur</span>())
					<span class="text-gray-500">// yalan</span><br /><br />

					a.<span class="text-purple-600">əlavə_et</span>(<span class="text-yellow-600">"Yeni"</span
					>) <span class="text-gray-500">// Sona əlavə et</span><br />
					a.<span class="text-purple-600">sil</span>(<span class="text-green-600">0</span>)
					<span class="text-gray-500">// İndeksdəki elementi sil</span><br />
					a.<span class="text-purple-600">sıralı_sil</span>(<span class="text-yellow-600"
						>"Test"</span
					>) <span class="text-gray-500">// Dəyərə görə sil</span><br />
					a.<span class="text-purple-600">sırala</span>()
					<span class="text-gray-500">// A-Z sırala</span><br />
					a.<span class="text-purple-600">əks_sırala</span>()
					<span class="text-gray-500">// Z-A sırala</span>
				</code>
			</div>
			<div class="space-y-2">
				<p class="text-gray-700"><strong>uzunluq()</strong> - Siyahının uzunluğunu qaytarır</p>
				<p class="text-gray-700"><strong>axtar(dəyər)</strong> - Dəyərin indeksini qaytarır</p>
				<p class="text-gray-700">
					<strong>boşdur()</strong> - Siyahının boş olub olmadığını yoxlayır
				</p>
				<p class="text-gray-700">
					<strong>əlavə_et(dəyər)</strong> - Siyahının sonuna element əlavə edir
				</p>
				<p class="text-gray-700">
					<strong>sil(indeks)</strong> - Verilmiş indeksdəki elementi silir
				</p>
				<p class="text-gray-700">
					<strong>sıralı_sil(dəyər)</strong> - Verilmiş dəyəri siyahıdan silir
				</p>
				<p class="text-gray-700"><strong>sırala()</strong> - Siyahını artan sırada düzür</p>
				<p class="text-gray-700"><strong>əks_sırala()</strong> - Siyahını azalan sırada düzür</p>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Daxili Funksiyalar</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">Çap</span>(<span class="text-purple-600">cəm</span>([<span
						class="text-green-600">1</span
					>,<span class="text-green-600">2</span>,<span class="text-green-600">3</span>,<span
						class="text-green-600">4</span
					>])) <span class="text-gray-500">// 10</span><br />
					<span class="text-blue-600">Çap</span>(<span class="text-purple-600">maksimum</span
					>([<span class="text-green-600">5</span>,<span class="text-green-600">2</span>,<span
						class="text-green-600">8</span
					>,<span class="text-green-600">1</span>])) <span class="text-gray-500">// 8</span><br />
					<span class="text-blue-600">Çap</span>(<span class="text-purple-600">minimum</span>([<span
						class="text-green-600">5</span
					>,<span class="text-green-600">2</span>,<span class="text-green-600">8</span>,<span
						class="text-green-600">1</span
					>])) <span class="text-gray-500">// 1</span><br />
					<span class="text-blue-600">Çap</span>(<span class="text-purple-600">ortalama</span
					>([<span class="text-green-600">2</span>,<span class="text-green-600">4</span>,<span
						class="text-green-600">6</span
					>])) <span class="text-gray-500">// 4</span>
				</code>
			</div>
		</section>
	</div>
</div>

<svelte:head>
	<title>Siyahılar - AzLang</title>
	<meta name="description" content="AzLang da siyahılar" />
</svelte:head>
