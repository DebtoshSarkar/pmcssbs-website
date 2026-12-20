<script>
	let { variant = 'primary', size = 'md', class: className = '', disabled = false, href = undefined, type = 'button', children, ...rest } = $props();

	const variants = {
		primary: 'bg-green-700 hover:bg-green-800 text-white focus:ring-green-500',
		gold: 'bg-amber-500 hover:bg-amber-600 text-amber-900 focus:ring-amber-400',
		light: 'bg-green-50 hover:bg-green-100 text-green-800 border border-green-200 focus:ring-green-200',
		ghost: 'hover:bg-green-50 text-green-800 focus:ring-green-200',
		danger: 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500',
		outline: 'border border-green-700 text-green-700 hover:bg-green-700 hover:text-white focus:ring-green-500'
	};

	const sizes = {
		sm: 'px-3 py-1.5 text-sm',
		md: 'px-4 py-2 text-sm',
		lg: 'px-6 py-3 text-base'
	};

	const classes = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus:ring-2 focus:ring-offset-1 ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;
</script>

{#if href}
	<a href={href} class={classes} {...rest}>
		{@render children()}
	</a>
{:else}
	<button type={type} class={classes} {disabled} {...rest}>
		{@render children()}
	</button>
{/if}
