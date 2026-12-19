<script>
	let { class: className = '', padding = 'p-6', border = true, children } = $props();
</script>

<div
	class="rounded-2xl bg-white border border-line shadow-sm {border ? '' : 'border-transparent'} transition-all hover:shadow-md {padding} {className}"
>
	{@render children()}
</div>