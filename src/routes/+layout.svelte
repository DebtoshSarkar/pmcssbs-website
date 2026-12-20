<script>
	import './layout.css';
	import Header from '#lib/components/layout/Header.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';

	/** @type {{children: import('svelte').Snippet, data: {user: any}}} */
	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
	<link
		href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Sans:wght@400;500;600;700&display=swap"
		rel="stylesheet"
	/>
	<meta name="description" content="Patanda Chandimangal Seva O Siksha Bikash Samiti — education, social service, gaushala, and community development in Birbhum, West Bengal." />
</svelte:head>

<div class="bg-amber-50 text-ink min-h-screen font-sans antialiased selection:bg-green-200 selection:text-green-900">
	<Header user={data.user} />
	<main>{@render children()}</main>
	<Footer />
</div>
