<script>
	let { label, type = 'text', placeholder = '', required = false, class: className = '', as = 'input', rows, ...rest } = $props();

	let id = $state(`input-${Math.random().toString(36).slice(2)}`);
</script>

<div class="space-y-1.5">
	{#if label}
		<label for={id} class="block text-sm font-semibold text-ink-800">{label}</label>
	{/if}
	{#if as === 'textarea'}
		<textarea
			id={id}
			{rows}
			placeholder={placeholder}
			class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all resize-none {className}"
			{required}
			{...rest}
		></textarea>
	{:else}
		<input
			id={id}
			type={type}
			placeholder={placeholder}
			class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all {className}"
			{required}
			{...rest}
		/>
	{/if}
</div>