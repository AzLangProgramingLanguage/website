<script lang="ts">
	import { Zap, Shield } from '@lucide/svelte'; // Assuming 'lucide-svelte' for icons
	import type { ActiveTab, CodeExample } from './types'; // Ensure types.ts is correctly imported

	// Svelte component props
	export let activeTab: ActiveTab;
	export let example: CodeExample;

	// Helper functions to determine content based on activeTab
	// In Svelte, you can define these as regular functions and call them in the markup.
	// Svelte's reactivity will ensure they re-run when `activeTab` or `example` changes.
	function getFeatureHighlights() {
		if (activeTab === 'async') {
			return `
          <div class="space-y-4">
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">gözlə</span> - Async/await pattern</div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">al</span> - HTTP sorğuları</div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">json</span> - JSON parsing</div>
            </div>
          </div>
        `;
		}

		if (activeTab === 'types') {
			return `
          <div class="space-y-4">
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">ədəd</span> - Number tipi</div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">göndər</span> - Return statement</div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>Compile zamanı tip yoxlaması</div>
            </div>
          </div>
        `;
		}

		if (activeTab === 'switch') {
			return `
          <div class="space-y-4">
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">seç/hal</span> - Switch-case strukturu</div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">çap</span> - Konsola yazdırma</div>
            </div>
            <div class="flex items-start gap-3">
              <div class="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
              <div><span class="font-semibold text-gray-900">kicilt/boyult</span> - String metodları</div>
            </div>
          </div>
        `;
		}

		return ''; // Return empty string if no tab matches
	}

	function getResultText() {
		switch (activeTab) {
			case 'async':
				return 'API məlumatları uğurla yükləndi';
			case 'types':
				return 'Hesablama: 42';
			case 'switch':
				return 'SALAM DÜNYA';
			default:
				return '';
		}
	}

	function getEmoji() {
		switch (activeTab) {
			case 'async':
				return '🚀';
			case 'types':
				return '🔒';
			case 'switch':
				return '💡';
			default:
				return '';
		}
	}
</script>

<div class="space-y-8">
	<div>
		<h3 class="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
			{getEmoji()}
			{example.title.replace(/^[🚀🔒💡]\s/u, '')}
		</h3>

		<p class="mb-6 text-lg text-gray-600">{example.explanation}</p>

		<!-- Use @html to render the raw HTML returned by getFeatureHighlights() -->
		{@html getFeatureHighlights()}
	</div>

	<!-- Performance & Safety Features -->
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
		<div class="rounded-xl border border-orange-100 bg-gradient-to-r from-orange-50 to-red-50 p-4">
			<div class="mb-2 flex items-center gap-2">
				<Zap class="h-5 w-5 text-orange-600" />
				<h4 class="font-bold text-gray-900">Rust Performansı</h4>
			</div>
			<p class="text-sm text-gray-600">Zero-cost abstractions və memory safety</p>
		</div>

		<div class="rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50 p-4">
			<div class="mb-2 flex items-center gap-2">
				<Shield class="h-5 w-5 text-blue-600" />
				<h4 class="font-bold text-gray-900">Type Safety</h4>
			</div>
			<p class="text-sm text-gray-600">Compile zamanı xəta aşkarlanması</p>
		</div>
	</div>

	<!-- Result based on active tab -->
	<div class="rounded-xl border border-red-100 bg-gradient-to-r from-red-50 to-green-50 p-6">
		<h4 class="mb-2 font-bold text-gray-900">🎯 Nəticə:</h4>
		<div class="rounded-lg border bg-white p-4 font-mono text-lg">
			{getResultText()}
		</div>
	</div>
</div>
