<script>
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
</script>

<div
	class="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-50 via-blue-50 to-green-50"
>
	<div class="mx-auto w-full max-w-md px-6 text-center">
		<div class="mb-8">
			<h1
				class="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-9xl font-bold text-transparent"
			>
				404
			</h1>
		</div>

		<div class="mb-8">
			<h2 class="mb-4 text-3xl font-bold text-gray-800">Səhifə tapılmadı</h2>
			<p class="mb-2 text-lg text-gray-600">Axtardığınız səhifə mövcud deyil və ya köçürülüb.</p>
			<p class="text-sm text-gray-500">URL-i yoxlayın və ya əsas səhifəyə qayıdın.</p>
		</div>

		<div class="mb-8">
			<div
				class="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-red-100 via-blue-100 to-green-100"
			>
				<div
					class="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-red-200 via-blue-200 to-green-200"
				>
					<div class="h-8 w-8 rounded-full bg-gradient-to-r from-red-400 to-green-400"></div>
				</div>
			</div>
		</div>

		<div class="space-y-4">
			<button
				on:click={() => goto('/')}
				class="flex w-full cursor-pointer items-center justify-center rounded bg-gradient-to-r from-red-600 to-green-600 px-4 py-2 text-white duration-300 hover:from-blue-700 hover:to-green-700"
			>
				<svg
					class="mr-2 h-4 w-4"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
					></path>
				</svg>
				Ana Səhifəyə Qayıt
			</button>
			<button
				on:click={() =>
					$page.url.pathname !== '/'
						? goto($page.url.pathname.split('/').slice(0, -1).join('/') || '/')
						: goto('/')}
				class="flex w-full cursor-pointer items-center justify-center rounded border border-gray-300 px-4 py-2 text-gray-700 duration-300 hover:bg-gray-50"
			>
				<svg
					class="mr-2 h-4 w-4"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M10 19l-7-7m0 0l7-7m-7 7h18"
					></path>
				</svg>
				Geri Qayıt
			</button>
		</div>

		<div class="mt-8 rounded-lg border border-red-100 bg-red-50/50 p-4">
			<p class="text-sm text-gray-600">Problemin davam etməsi halında, bizimlə əlaqə saxlayın.</p>
		</div>
	</div>
</div>
