<div class="max-w-4xl">
	<h1
		class="mb-6 bg-gradient-to-r from-red-600 via-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent"
	>
		Mətn Tipləri
	</h1>
	<div class="space-y-6 rounded-2xl bg-white p-8 shadow-xl">
		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Mətn Yaratma</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> a: <span class="text-orange-600">mətn</span> =
					<span class="text-yellow-600">"Salam"</span><br />
					<span class="text-blue-600">dəyişən</span> mesaj:
					<span class="text-orange-600">mətn</span>
					= <span class="text-yellow-600">"Xoş gəlmisiniz"</span>
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Mətn Metodları</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> mətn =
					<span class="text-yellow-600">"Salam Dünya"</span><br />
					<span class="text-blue-600">çap</span>(mətn.<span class="text-purple-600">böyüt</span>())
					<span class="text-gray-500">// "SALAM DÜNYA"</span><br />
					<span class="text-blue-600">çap</span>(mətn.<span class="text-purple-600">kiçilt</span>())
					<span class="text-gray-500">// "salam dünya"</span><br />
					<span class="text-blue-600">çap</span>(mətn.<span class="text-purple-600">uzunluq</span
					>()) <span class="text-gray-500">// 11</span><br />
					<span class="text-blue-600">çap</span>(mətn.<span class="text-purple-600"
						>kənar_təmizlə</span
					>()) <span class="text-gray-500">// Boşluqları təmizlə</span><br />
					<span class="text-blue-600">çap</span>(mətn.<span class="text-purple-600">əvəzlə</span
					>(<span class="text-yellow-600">"Salam"</span>,
					<span class="text-yellow-600">"Xoş"</span>))
					<span class="text-gray-500">// "Xoş Dünya"</span><br />
					<span class="text-blue-600">çap</span>(mətn.<span class="text-purple-600">kəs</span>(<span
						class="text-green-600">0</span
					>, <span class="text-green-600">5</span>))
					<span class="text-gray-500">// "Salam"</span><br />
					<span class="text-blue-600">çap</span>(mətn.<span class="text-purple-600">böl</span>(<span
						class="text-yellow-600">" "</span
					>)) <span class="text-gray-500">// ["Salam", "Dünya"]</span><br />
					<span class="text-blue-600">çap</span>(<span class="text-purple-600">birləşdir</span
					>([<span class="text-yellow-600">"Salam"</span>,
					<span class="text-yellow-600">"Dünya"</span>], <span class="text-yellow-600">" "</span>))
					<span class="text-gray-500">// "Salam Dünya"</span>
				</code>
			</div>
			<div class="space-y-2">
				<p class="text-gray-700"><strong>böyüt()</strong> - Bütün hərfləri böyük hərfə çevirir</p>
				<p class="text-gray-700"><strong>kiçilt()</strong> - Bütün hərfləri kiçik hərfə çevirir</p>
				<p class="text-gray-700"><strong>uzunluq()</strong> - Mətnin uzunluğunu qaytarır</p>
				<p class="text-gray-700">
					<strong>kənar_təmizlə()</strong> - Başlanğıc və son boşluqları silir
				</p>
				<p class="text-gray-700">
					<strong>əvəzlə(köhnə, yeni)</strong> - Mətnin bir hissəsini əvəz edir
				</p>
				<p class="text-gray-700">
					<strong>kəs(başlanğıc, son)</strong> - Mətnin bir hissəsini kəsir
				</p>
				<p class="text-gray-700"><strong>böl(ayırıcı)</strong> - Mətni siyahıya bölür</p>
				<p class="text-gray-700">
					<strong>birləşdir(siyahı, ayırıcı)</strong> - Siyahını mətnə birləşdirir
				</p>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Mətn Şablonları</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> ad =
					<span class="text-yellow-600">"Əli"</span><br />
					<span class="text-blue-600">sabit</span> yas = <span class="text-green-600">25</span><br
					/>
					<span class="text-blue-600">çap</span>(<span class="text-yellow-600"
						>`Mən $&#123;ad&#125;, $&#123;yas&#125; yaşındayam`</span
					>)
				</code>
			</div>
		</section>
	</div>
</div>

<svelte:head>
	<title>Mətnlər - AzLang</title>
	<meta name="description" content="AzLang da mətnlər və funksiyalar" />
</svelte:head>
