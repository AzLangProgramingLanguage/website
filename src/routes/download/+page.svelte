<script lang="ts">
	import { Monitor, Download, FileArchive, Play } from '@lucide/svelte';
</script>

<div class="min-h-screen bg-gradient-to-br from-red-50 via-blue-50 to-green-50">
	<div class="mx-auto flex max-w-4xl flex-col gap-8 px-6 py-16">
		<p class="text-center text-xl text-gray-600">
			Azərbaycan dilində proqramlaşdırmaya başlamaq üçün AzLang-ı yükləyin
		</p>

		<div class=" rounded-2xl bg-white p-8 shadow-xl">
			<div class="mb-8 text-center">
				<Monitor class="mx-auto mb-4 h-16 w-16 text-blue-600" />
				<h2 class="mb-2 text-3xl font-bold text-gray-900">Windows üçün</h2>
				<p class="text-gray-600">Windows 10/11 və daha yuxarı versiyalar üçün</p>
			</div>

			<div class="text-center">
				<a
					href="https://github.com/Prestgg1/AzLang/releases/download/azlangsetup/azlang_win_setup_0_0_2.zip"
					download
					class="my-4 inline-flex transform items-center justify-center rounded-lg bg-gradient-to-r from-red-600 via-blue-600 to-green-600 px-4 px-12 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
				>
					<Download class="mr-3 h-6 w-6" />
					Windows üçün Yüklə
				</a>
				<p class="mt-3 text-sm text-gray-500">Fayl ölçüsü: ~84.5MB | Versiya: v0.0.2</p>
			</div>
		</div>

		<div class=" rounded-2xl bg-white p-8 shadow-xl">
			<h3 class="mb-6 flex items-center text-2xl font-bold text-gray-900">
				<FileArchive class="mr-3 h-6 w-6 text-green-600" />
				Quraşdırma Təlimatları
			</h3>

			<div class="flex flex-col gap-6">
				<div class="flex items-start gap-4">
					<div
						class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-600"
					>
						1
					</div>
					<div>
						<h4 class="mb-2 font-semibold text-gray-900">Faylı Yükləyin</h4>
						<p class="text-gray-600">
							Yuxarıdakı "Windows üçün Yüklə" düyməsinə basaraq <code
								class="rounded bg-gray-100 px-2 py-1 text-sm">AzLangWindows.tar.zst</code
							> faylını kompüterinizə yükləyin.
						</p>
					</div>
				</div>

				<div class="flex items-start gap-4">
					<div
						class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600"
					>
						2
					</div>
					<div>
						<h4 class="mb-2 font-semibold text-gray-900">Arxivi Açın</h4>
						<p class="text-gray-600">
							<code class="rounded bg-gray-100 px-2 py-1 text-sm">AzLangWindows.tar.zst</code> faylını
							istədiyiniz qovluğa çıxardın. Əgər WinRAR və ya 7-Zip proqramınız yoxdursa, Windows-un
							daxili arxiv açıcısından istifadə edə bilərsiniz.
						</p>
					</div>
				</div>

				<div class="flex items-start gap-4">
					<div
						class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-600"
					>
						3
					</div>
					<div class="flex flex-col gap-2">
						<h4 class="mb-2 font-semibold text-gray-900">Quraşdırma Skriptini İşə Salın</h4>
						<p class="mb-3 text-gray-600">
							Çıxardılan qovluğun içində <code class="rounded bg-gray-100 px-2 py-1 text-sm"
								>yukle.bat</code
							> faylını tapın və üzərinə iki dəfə klik edin.
						</p>
						<div class="rounded-lg border border-green-200 bg-green-50 p-4">
							<div class="flex items-center text-green-800">
								<Play class="mr-2 h-4 w-4" />
								<span class="font-medium"
									>yukle.bat faylını işə saldıqdan sonra quraşdırma avtomatik olaraq tamamlanacaq!</span
								>
							</div>
						</div>
					</div>
				</div>

				<div class="flex items-start space-x-4">
					<div
						class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-600"
					>
						4
					</div>
					<div>
						<h4 class="mb-2 font-semibold text-gray-900">Quraşdırmanı Yoxlayın</h4>
						<p class="text-gray-600">
							Quraşdırma tamamlandıqdan sonra Command Prompt-u açın və <code
								class="rounded bg-gray-100 px-2 py-1 text-sm">azcli</code
							> əmrini yazın. Əgər uygun çıxtı alırsanız, quraşdırma uğurla tamamlanıb!
						</p>
					</div>
				</div>
			</div>
		</div>

		<div class=" text-center">
			<a
				href="/"
				class="inline-flex items-center rounded-lg border border-gray-300 px-6 py-3 text-lg font-medium text-gray-700 transition-colors hover:bg-gray-50"
			>
				Ana Səhifəyə Qayıt
			</a>
		</div>
	</div>
</div>

<svelte:head>
	<title>Yüklə - AzLang</title>
	<meta
		name="description"
		content="AzLang dilinin quraşdırılması üçün AzLangWindows.tar.zst faylını yükləyin"
	/>
</svelte:head>
