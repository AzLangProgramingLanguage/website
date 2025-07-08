<script>
	import DocsSidebar from '../../components/docs/DocsSidebar.svelte';

	let { children } = $props();
</script>

<!-- Ortalanmış Layout -->
<div class="relative flex min-h-screen w-full justify-center bg-gray-50 p-6">
	<!-- Maksimum genişlik konteyneri -->
	<div class="flex w-full max-w-7xl gap-6">
		<DocsSidebar />
		<div class="flex-1 overflow-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
			{@render children()}
		</div>
	</div>
</div>
