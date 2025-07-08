<div class="max-w-4xl">
	<h1
		class="mb-6 bg-gradient-to-r from-red-600 via-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent"
	>
		Funksiyalar
	</h1>
	<div class="space-y-6 rounded-2xl bg-white p-8 shadow-xl">
		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Sadə Funksiya</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">funksiya</span>
					<span class="text-purple-600">salam</span>()<br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">çap</span>(<span
						class="text-yellow-600">"Salam"</span
					>)<br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span>
					<span class="text-green-600">1</span><br /><br />

					<span class="text-blue-600">sabit</span> a = <span class="text-purple-600">salam</span>()
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Parametrli Funksiya</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">funksiya</span>
					<span class="text-purple-600">artir</span>(<span class="text-blue-600">dəyişən</span> c:
					<span class="text-orange-600">ədəd</span>)<br />
					&nbsp;&nbsp;&nbsp;&nbsp;c = c + <span class="text-green-600">1</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span> c<br /><br />

					<span class="text-blue-600">sabit</span> nəticə =
					<span class="text-purple-600">artir</span>(<span class="text-green-600">5</span>)
					<span class="text-gray-500">// 6</span>
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Çoxlu Parametrli Funksiya</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">funksiya</span>
					<span class="text-purple-600">hesabla</span>(a: <span class="text-orange-600">ədəd</span>,
					b: <span class="text-orange-600">ədəd</span>, əməliyyat:
					<span class="text-orange-600">mətn</span>)<br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">əgər</span> əməliyyat ==
					<span class="text-yellow-600">"toplam"</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span>
					a + b<br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">yoxsa</span> əməliyyat ==
					<span class="text-yellow-600">"fərq"</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span>
					a - b<br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">əks</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span>
					<span class="text-green-600">0</span><br /><br />

					<span class="text-blue-600">çap</span>(<span class="text-purple-600">hesabla</span>(<span
						class="text-green-600">10</span
					>, <span class="text-green-600">5</span>, <span class="text-yellow-600">"toplam"</span>))
					<span class="text-gray-500">// 15</span>
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Açar Sözlər</h2>
			<div class="space-y-2">
				<p class="text-gray-700">
					<strong class="text-blue-600">funksiya</strong> - Funksiya təyin edir
				</p>
				<p class="text-gray-700"><strong class="text-blue-600">qaytar</strong> - Nəticə qaytarır</p>
				<p class="text-gray-700"><strong class="text-orange-600">ədəd</strong> - Rəqəm tipi</p>
				<p class="text-gray-700"><strong class="text-orange-600">mətn</strong> - Mətn tipi</p>
			</div>
		</section>
	</div>
</div>

<svelte:head>
	<title>Funksiyalar - AzLang</title>
	<meta name="description" content="AzLang da funksiyalar" />
</svelte:head>
