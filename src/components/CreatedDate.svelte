<script lang="ts">
	import { onMount } from "svelte";

	const foundedDate = new Date("2025-06-03");

	let days = 0;

	function calculateAge() {
		const now = new Date();

		const diffMs = now.getTime() - foundedDate.getTime();

		days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

	}

	onMount(() => {
		calculateAge();

		const interval = setInterval(calculateAge, 1000 * 60 * 60);

		return () => clearInterval(interval);
	});
</script>

<section class="my-12 mx-4">
	<div
		class="relative overflow-hidden  p-[1px]"
	>
		<div
			class="rounded-3xl bg-white/95 p-8 backdrop-blur"
		>
			<div class="text-center">
				<div
					class="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-red-500 via-blue-500 to-green-500 text-3xl text-white"
				>
					🚀
				</div>

				<h2 class="mb-2 text-3xl font-bold text-gray-900">
					AzLang İnkişaf Tarixi
				</h2>

				<p class="mb-8 text-gray-600">
					Bu layihə yaradıldığı gündən etibarən aktiv şəkildə inkişaf etdirilir.
				</p>

					<div class="rounded-2xl bg-green-50 p-6">
						<div class="text-4xl font-extrabold text-green-600">
							{days}
						</div>
						<div class="mt-2 text-sm font-medium text-gray-600">
							Gün
						</div>
					</div>

				<div
					class="mt-8 rounded-2xl bg-gray-50 px-6 py-4 text-sm text-gray-600"
				>
					📅 İlk buraxılış tarixi:
					<span class="font-semibold text-gray-900">
						{foundedDate.toLocaleDateString("az-AZ")}
					</span>
				</div>
			</div>
		</div>
	</div>
</section>