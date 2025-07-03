<script lang="ts">
	import { Zap } from '@lucide/svelte';
	import CodeTabs from './CodeTabs.svelte';
	import CodeBlock from './CodeBlock.svelte';
	import FeatureExplanation from './FeatureExplanation.svelte';

	type ActiveTab = 'enum' | 'types' | 'switch';

	interface CodeExampleDetail {
		title: string;
		code: string;
		highlight: string;
		explanation: string;
	}

	interface CodeExamples {
		enum: CodeExampleDetail;
		types: CodeExampleDetail;
		switch: CodeExampleDetail;
	}

	let activeTab: ActiveTab = 'enum';

	const examples: CodeExamples = {
		enum: {
			title: '🚀 Növləndirmə',
			code: `növ Rəng:
    Qırmızı
    Siyahı
    Mavi

funksiya çapRəng(rəng: Rəng):
    çap(rəng)`,
			highlight: `
  <span style="color:#8be9fd;">növ</span> <span style="color:#50fa7b;">Rəng</span>:
    <span style="color:#f1fa8c;">Qırmızı</span>
    <span style="color:#f1fa8c;">Siyahı</span>
    <span style="color:#f1fa8c;">Mavi</span>

<span style="color:#8be9fd;">funksiya</span> <span style="color:#50fa7b;">çapRəng</span>(<span style="color:#50fa7b;">rəng</span>: <span style="color:#50fa7b;">Rəng</span>):
    <span style="color:#ff79c6;">çap</span>(<span style="color:#50fa7b;">rəng</span>)
      `,
			explanation: 'Növləndirmə ilə tip sistemi'
		},
		types: {
			title: '🔒 Type Safety',
			code: `funksiya hesabla(a: ədəd, b: ədəd):
    çap(a * b)
    qaytar a * b`,
			highlight: `
  <span style="color:#8be9fd;">funksiya</span> <span style="color:#50fa7b;">hesabla</span>(<span style="color:#50fa7b;">a</span>: <span style="color:#ffb86c;">ədəd</span>, <span style="color:#50fa7b;">b</span>: <span style="color:#ffb86c;">ədəd</span>):
    <span style="color:#ff79c6;">çap</span>(<span style="color:#50fa7b;">a</span> * <span style="color:#50fa7b;">b</span>)
    <span style="color:#8be9fd;">qaytar</span> <span style="color:#50fa7b;">a</span> * <span style="color:#50fa7b;">b</span>
      `,
			explanation: 'Güclü tip sistemi ilə runtime xətalarının qarşısını almaq'
		},
		switch: {
			title: '💡 Control Flow',
			code: `dəyişən soz = "Salam Dünya"
  
  dəyişən emr = "boyuk"
  
  uyğun emr:
    "kicik"-> çap(soz.kicilt())
    "boyuk" -> çap(soz.böyüt())
    _ -> çap("Naməlum əmr!")`,
			highlight: `
  <span style="color:#8be9fd;">dəyişən</span> <span style="color:#50fa7b;">soz</span> = <span style="color:#f1fa8c;">"Salam Dünya"</span>
  
  <span style="color:#8be9fd;">dəyişən</span> <span style="color:#50fa7b;">emr</span> = <span style="color:#f1fa8c;">"boyuk"</span>
  
  <span style="color:#8be9fd;">uyğun</span> <span style="color:#50fa7b;">emr</span>:
    <span style="color:#f1fa8c;">"kicik"</span> -> <span style="color:#50fa7b;">soz</span>.<span style="color:#bd93f9;">kicilt</span>()
    <span style="color:#f1fa8c;">"boyuk"</span> -> <span style="color:#50fa7b;">soz</span>.<span style="color:#bd93f9;">böyüt</span>()
    _ -> <span style="color:#ff79c6;">çap</span>(<span style="color:#f1fa8c;">"Naməlum əmr!"</span>)
      `,
			explanation: 'Anlaşıqlı kontrol strukturları və pattern matching'
		}
	};

	// Event handler for tab changes
	function handleTabChange(tab: ActiveTab) {
		activeTab = tab;
	}
</script>

<section class="bg-gradient-to-br from-gray-50 to-gray-100 px-6 py-20">
	<div class="mx-auto max-w-6xl">
		<div class="mb-16 text-center">
			<h2 class="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">
				Güçlü <span class="bg-gradient-to-r from-red-600 to-green-600 bg-clip-text text-transparent"
					>Xüsusiyyətlər</span
				>
			</h2>
			<p class="mx-auto mb-8 max-w-3xl text-xl text-gray-600">
				AzLang modern proqramlaşdırmanın bütün ehtiyaclarını qarşılayır. Rust dili ilə yazıldığı
				üçün Rust qədər sürətlidir.
			</p>

			<div
				class="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-gradient-to-r from-orange-100 to-red-100 px-6 py-3"
			>
				<Zap class="h-5 w-5 text-orange-600" />
				<span class="font-semibold text-orange-800">Rust ilə yazılıb - Rust qədər sürətli</span>
			</div>
		</div>

		<div class="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
			<div>
				<CodeTabs {examples} {activeTab} onTabChange={(tab) => (activeTab = tab)} />
				<CodeBlock
					code={examples[activeTab].code}
					{activeTab}
					highlight={examples[activeTab].highlight}
				/>
			</div>

			<FeatureExplanation {activeTab} example={examples[activeTab]} />
		</div>
	</div>
</section>
