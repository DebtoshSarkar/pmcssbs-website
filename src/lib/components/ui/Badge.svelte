<script>
	let { variant = 'default', class: className = '', children } = $props();

	const variants = {
		default: 'bg-slate-100 text-slate-700 border border-slate-200',
		green: 'bg-green-100 text-green-800 border border-green-200',
		gold: 'bg-amber-100 text-amber-800 border border-amber-200',
		pending: 'bg-amber-50 text-amber-800 border border-amber-200',
		approved: 'bg-green-50 text-green-800 border border-green-200',
		rejected: 'bg-red-50 text-red-800 border border-red-200'
	};
</script>

<span class="inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold {variants[variant]} {className}">
	{@render children()}
</span>