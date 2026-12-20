<script>
	import { locale } from '#lib/stores/index.svelte.js';
	import Hero from '#lib/components/sections/Hero.svelte';
	import About from '#lib/components/sections/About.svelte';
	import School from '#lib/components/sections/School.svelte';
	import Admission from '#lib/components/sections/Admission.svelte';
	import Shop from '#lib/components/sections/Shop.svelte';
	import Gaushala from '#lib/components/sections/Gaushala.svelte';
	import Departments from '#lib/components/sections/Departments.svelte';
	import PublicRegistration from '#lib/components/sections/PublicRegistration.svelte';
	import EyeRegistration from '#lib/components/sections/EyeRegistration.svelte';
	import Contact from '#lib/components/sections/Contact.svelte';

	$effect(() => {
		document.documentElement.lang = locale.value;
	});
</script>

<svelte:head>
	<title>Patanda Chandimangal Seva O Siksha Bikash Samiti</title>
</svelte:head>

<div class="min-h-screen flex flex-col">
	<Hero />
	<About />
	<School />
	<Admission />
	<Departments />
	<Gaushala />
	<Shop />
	<PublicRegistration />
	<EyeRegistration />
	<Contact />
</div>
