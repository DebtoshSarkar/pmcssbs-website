<script>
	import {
		CircleHelp,
		Droplet,
		Eye,
		Handshake,
		Leaf,
		MapPin,
		Milk,
		NotebookPen,
		School,
		ShoppingBag,
		SoapDispenserDroplet,
		Sprout,
		Stethoscope,
		Trees,
		Wheat,
		GraduationCap
	} from '@lucide/svelte';

	let { name = 'circle-help', size = 24, strokeWidth = 2, class: className = '' } = $props();

	const icons = {
		'graduation-cap': GraduationCap,
		handshake: Handshake,
		leaf: Leaf,
		'shopping-bag': ShoppingBag,
		stethoscope: Stethoscope,
		eye: Eye,
		sprout: Sprout,
		droplet: Droplet,
		milk: Milk,
		soap: SoapDispenserDroplet,
		'notebook-pen': NotebookPen,
		'map-pin': MapPin,
		school: School,
		wheat: Wheat,
		trees: Trees
	};

	const IconComponent = $derived(icons[name] ?? CircleHelp);
</script>

{#if name === 'cow'}
	<svg
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width={strokeWidth}
		stroke-linecap="round"
		stroke-linejoin="round"
		class={className}
		aria-hidden="true"
	>
		<path d="M5.5 8.5C3.8 8.2 2.8 7.1 2.5 5.5c1.8-.2 3.2.4 4.2 1.7" />
		<path d="M18.5 8.5c1.7-.3 2.7-1.4 3-3-1.8-.2-3.2.4-4.2 1.7" />
		<path d="M7 7.5c1.3-1.3 2.9-2 5-2s3.7.7 5 2l1 5.5c0 3.3-2.7 6-6 6s-6-2.7-6-6l1-5.5Z" />
		<circle cx="9.5" cy="12" r=".75" fill="currentColor" stroke="none" />
		<circle cx="14.5" cy="12" r=".75" fill="currentColor" stroke="none" />
		<path d="M9 15.5c1.8 1.2 4.2 1.2 6 0" />
		<path d="M10 17.5h4" />
	</svg>
{:else}
	<IconComponent {size} {strokeWidth} class={className} aria-hidden="true" />
{/if}
