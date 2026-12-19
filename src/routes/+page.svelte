<script>
	import { locale } from '#lib/stores/index.svelte.js';
	import Hero from '#lib/components/sections/Hero.svelte';
	import About from '#lib/components/sections/About.svelte';
	import School from '#lib/components/sections/School.svelte';
	import Admission from '#lib/components/sections/Admission.svelte';
	import SchoolAdmin from '#lib/components/sections/SchoolAdmin.svelte';
	import Shop from '#lib/components/sections/Shop.svelte';
	import Gaushala from '#lib/components/sections/Gaushala.svelte';
	import Departments from '#lib/components/sections/Departments.svelte';
	import PublicRegistration from '#lib/components/sections/PublicRegistration.svelte';
	import EyeRegistration from '#lib/components/sections/EyeRegistration.svelte';
	import HeadOffice from '#lib/components/sections/HeadOffice.svelte';
	import Contact from '#lib/components/sections/Contact.svelte';

	$effect(() => {
		document.documentElement.lang = locale.value;
	});
</script>

<div class="min-h-screen flex flex-col">
	<Hero />
	<About />
	<School />
	<Admission />
	<SchoolAdmin />
	<Shop />
	<Gaushala />
	<Departments />
	<PublicRegistration />
	<EyeRegistration />
	<HeadOffice />
	<Contact />
</div>


