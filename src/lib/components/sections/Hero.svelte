<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { fade } from 'svelte/transition';
</script>

<section id="home" class="pt-20 pb-16 lg:pt-24 lg:pb-24" transition:fade={{ duration: 400 }}>
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
			<div>
				<Badge variant="gold" class="inline-block mb-4">
					{t('siteTagline')}
				</Badge>
				<h1 class="text-3xl md:text-5xl lg:text-6xl font-bold text-deep tracking-tight leading-tight mb-6">
					{t('heroTitle')}
				</h1>
				<p class="text-lg text-muted leading-relaxed mb-8 max-w-xl">
					{t('heroSubtitle')}
				</p>
				<div class="flex flex-wrap gap-3">
					<Button variant="primary" as="a" href="#admission" class="w-auto">
						{t('btnAdmission')}
					</Button>
					<Button variant="gold" as="a" href="#shop" class="w-auto">
						{t('btnShop')}
					</Button>
				</div>
			</div>
			<div class="relative">
				<div class="absolute -inset-1 bg-gradient-to-r from-green-200 to-amber-100 rounded-2xl blur opacity-40"></div>
				<div class="relative bg-gradient-to-br from-green-50 to-amber-50 rounded-2xl border border-line p-8 min-h-[200px] flex items-center justify-center text-6xl md:text-8xl font-black text-deep/20 select-none">
					📚 🌱 🐄
				</div>
			</div>
		</div>
	</div>
</section>


