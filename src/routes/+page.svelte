<script lang="ts">
	import Hero from '../components/Hero.svelte';
	import Features from '../components/Features.svelte';
	import CodeExample from '../components/CodeExample.svelte';
	import Footer from '../components/Footer.svelte';

	let a = 5;
</script>

<div class="min-h-screen bg-gradient-to-br from-red-50 via-white to-green-50">
	<button
		on:click={() => {
			a++;
		}}>{a}</button
	>
	<Hero />
	<Features />
	<CodeExample />
	<Footer />
</div>

<svelte:head>
	<title>AzLang</title>
	<meta name="description" content="Azərbaycan dilində yaradılmış müasir proqramlaşdırma dili" />
</svelte:head>
