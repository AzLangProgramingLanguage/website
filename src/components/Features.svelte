<script>
	import { Shield, Zap, Heart, Code, Globe, Cpu } from '@lucide/svelte';

	const features = [
		{
			icon: Shield,
			title: 'Type Safety',
			description: 'Güclü tip sistemi ilə xətaları erkən aşkar etmək',
			color: 'text-red-600',
			bg: 'bg-red-50'
		},
		{
			icon: Zap,
			title: 'Yüksək Performans',
			description: 'Optimize edilmiş kod icra və sürətli runtime',
			color: 'text-yellow-600',
			bg: 'bg-yellow-50'
		},
		{
			icon: Heart,
			title: 'Developer Dostu',
			description: 'Anlaşıqlı sintaksis və yaxşı developer experience',
			color: 'text-pink-600',
			bg: 'bg-pink-50'
		},
		{
			icon: Code,
			title: 'Modern Sintaksis',
			description: 'Müasir proqramlaşdırma dillərinin ən yaxşı xüsusiyyətləri',
			color: 'text-blue-600',
			bg: 'bg-blue-50'
		},
		{
			icon: Globe,
			title: 'Azərbaycan Dilində',
			description: 'Doğma dildə proqramlaşdırma imkanı',
			color: 'text-green-600',
			bg: 'bg-green-50'
		},
		{
			icon: Cpu,
			title: 'Cross-Platform',
			description: 'Müxtəlif platformalarda işləyən tətbiqlər yaratmaq',
			color: 'text-purple-600',
			bg: 'bg-purple-50'
		}
	];
</script>

<section class="bg-white px-6 py-20">
	<div class="mx-auto max-w-7xl">
		<div class="mb-16 text-center">
			<h2 class="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
				Niyə <span class="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent"
					>AzLang</span
				>?
			</h2>
			<p class="mx-auto max-w-3xl text-xl text-gray-600">
				AzLang müasir proqramlaşdırmanın ən yaxşı xüsusiyyətlərini Azərbaycan dilinin gözəlliyi ilə
				birləşdirir
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each features as feature, index (index)}
				<div class={`rounded-xl p-6 shadow-md transition-shadow hover:shadow-lg`}>
					<div
						class={`flex h-12 w-12 items-center justify-center ${feature.bg} mb-4 rounded-2xl ${feature.color} shadow`}
					>
						<svelte:component this={feature.icon} class="h-6 w-6" />
					</div>
					<h3 class="mb-2 text-xl font-semibold text-gray-800">{feature.title}</h3>
					<p class="text-gray-600">{feature.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>
