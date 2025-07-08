<div class="max-w-4xl">
	<h1
		class="mb-6 bg-gradient-to-r from-red-600 via-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent"
	>
		Şərtli İfadələr və Dövrülər
	</h1>
	<div class="space-y-6 rounded-2xl bg-white p-8 shadow-xl">
		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Şərtli İfadələr</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">əgər</span> c == <span class="text-green-600">6</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span> c<br />
					<span class="text-blue-600">yoxsa</span> c == <span class="text-green-600">7</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span> c<br />
					<span class="text-blue-600">əks</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">qaytar</span> c
				</code>
			</div>
			<div class="space-y-2">
				<p class="text-gray-700">
					<strong class="text-blue-600">əgər</strong> - şərt doğru olduqda
				</p>
				<p class="text-gray-700"><strong class="text-blue-600">yoxsa</strong> - alternativ şərt</p>
				<p class="text-gray-700">
					<strong class="text-blue-600">əks</strong> - heç bir şərt ödənmədiyi halda
				</p>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Dövrülər</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">gəz</span> <span class="text-purple-600">aralıq</span>(<span
						class="text-green-600">1</span
					>, <span class="text-green-600">1000</span>) <span class="text-blue-600">içində</span>
					i<br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">çap</span>(i)
				</code>
			</div>
			<div class="space-y-2">
				<p class="text-gray-700"><strong class="text-blue-600">gəz</strong> - dövrü başladır</p>
				<p class="text-gray-700">
					<strong class="text-purple-600">aralıq</strong> - rəqəm aralığı müəyyən edir
				</p>
				<p class="text-gray-700">
					<strong class="text-blue-600">içində</strong> - dövrü dəyişənini təyin edir
				</p>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Pattern Matching</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">uyğun</span> reng<br />
					&nbsp;&nbsp;&nbsp;&nbsp;Qirmizi {'->'} <span class="text-blue-600">çap</span>(<span
						class="text-yellow-600">"Qirmizi"</span
					>)<br />
					&nbsp;&nbsp;&nbsp;&nbsp;Yasil {'->'} <span class="text-blue-600">çap</span>(<span
						class="text-yellow-600">"Yasil"</span
					>)<br />
					&nbsp;&nbsp;&nbsp;&nbsp;Qara {'->'} <span class="text-blue-600">çap</span>(<span
						class="text-yellow-600">"Qara"</span
					>)
				</code>
			</div>
			<p class="text-gray-700">
				<strong class="text-blue-600">uyğun</strong> dəyərlərə əsasən müxtəlif əməliyyatlar icra etmək
				üçün istifadə edilir.
			</p>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Tiplər (Enums)</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">növ</span> <span class="text-purple-600">Rengler</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;Qirmizi<br />
					&nbsp;&nbsp;&nbsp;&nbsp;Yasil<br />
					&nbsp;&nbsp;&nbsp;&nbsp;Qara<br /><br />

					<span class="text-blue-600">sabit</span> reng:
					<span class="text-purple-600">Rengler</span> = Qirmizi
				</code>
			</div>
		</section>
	</div>
</div>

<svelte:head>
	<title>Şərtlər və Dövrlər - AzLang</title>
	<meta name="description" content="AzLang da şərtlər və dövrlər" />
</svelte:head>
