<script>
	let { title, subtitle, class: className = '' } = $props();
</script>

<div class="{className}">
	<h2 class="text-2xl font-bold text-deep tracking-tight">{title}</h2>
	{#if subtitle}
		<p class="mt-1 text-muted text-sm">{subtitle}</p>
	{/if}
</div>