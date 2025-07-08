<div class="max-w-4xl">
	<h1
		class="mb-6 bg-gradient-to-r from-red-600 via-blue-600 to-green-600 bg-clip-text text-4xl font-bold text-transparent"
	>
		Obyektlər
	</h1>
	<div class="space-y-6 rounded-2xl bg-white p-8 shadow-xl">
		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Obyekt Təyini</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">Obyekt</span> <span class="text-purple-600">Adam</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;ad: <span class="text-orange-600">mətn</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;soyad: <span class="text-orange-600">mətn</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;yas: <span class="text-orange-600">ədəd</span><br />
					&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">metod</span>
					<span class="text-purple-600">qeydi</span>()<br />
					&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="text-blue-600">çap</span
					>(<span class="text-yellow-600">`Mən $&#123;öz.ad&#125;`</span>)
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Obyekt Yaratma</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">sabit</span> adam =
					<span class="text-purple-600">Adam</span>&#123;<span class="text-yellow-600">"Prest"</span
					>, <span class="text-yellow-600">"Guliyev"</span>,
					<span class="text-green-600">17</span>&#125;<br />
					adam.<span class="text-purple-600">qeydi</span>()
					<span class="text-gray-500">// "Mən Prest"</span>
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Xüsusiyyətlərə Müraciət</h2>
			<div class="mb-4 rounded-lg bg-gray-100 p-4">
				<code class="text-sm">
					<span class="text-blue-600">çap</span>(adam.ad)
					<span class="text-gray-500">// "Prest"</span><br />
					<span class="text-blue-600">çap</span>(adam.yas)
					<span class="text-gray-500">// 17</span><br />
					adam.yas = <span class="text-green-600">18</span>
					<span class="text-gray-500">// Yaş dəyişdirildi</span>
				</code>
			</div>
		</section>

		<section>
			<h2 class="mb-4 text-2xl font-semibold text-gray-800">Açar Sözlər</h2>
			<div class="space-y-2">
				<p class="text-gray-700">
					<strong class="text-blue-600">Obyekt</strong> - Obyekt sinfini təyin edir
				</p>
				<p class="text-gray-700">
					<strong class="text-blue-600">metod</strong> - Obyekt metodunu təyin edir
				</p>
				<p class="text-gray-700">
					<strong class="text-blue-600">öz</strong> - Obyektin özünə istinad edir
				</p>
			</div>
		</section>
	</div>
</div>
<svelte:head>
	<title>Obyektlər - AzLang</title>
	<meta name="description" content="AzLang dilinin obyektlərin idarəsi" />
</svelte:head>
