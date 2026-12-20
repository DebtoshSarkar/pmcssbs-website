<script>
	import { t } from '#lib/stores/index.svelte.js';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import AppIcon from '#lib/components/ui/AppIcon.svelte';
	import { fade } from 'svelte/transition';
</script>

<section id="home" class="pt-16 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-b from-amber-50 to-white" transition:fade={{ duration: 400 }}>
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
			<div>
				<Badge variant="gold" class="inline-block mb-5">
					{t('siteTagline')}
				</Badge>
				<h1 class="text-3xl md:text-5xl lg:text-6xl font-bold text-deep tracking-tight leading-tight mb-6">
					{t('heroTitle')}
				</h1>
				<p class="text-lg text-muted leading-relaxed mb-8 max-w-xl">
					{t('heroSubtitle')}
				</p>
				<div class="flex flex-wrap gap-3">
					<Button variant="primary" href="/#admission" size="lg">
						{t('btnAdmission')}
					</Button>
					<Button variant="light" href="/#shop" size="lg">
						{t('btnShop')}
					</Button>
				</div>
				<div class="mt-10 flex flex-wrap gap-6 text-sm text-muted">
					<div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-green-600"></span>Education</div>
					<div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-amber-500"></span>Service</div>
					<div class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-green-600"></span>Self-Reliance</div>
				</div>
			</div>
			<div class="relative">
				<div class="absolute -inset-2 bg-gradient-to-r from-green-100 to-amber-100 rounded-3xl blur-xl opacity-60"></div>
				<div class="relative bg-white rounded-3xl border border-line shadow-sm p-8 md:p-10">
					<div class="grid grid-cols-2 gap-4">
						<div class="rounded-2xl bg-green-50 border border-green-100 p-5">
							<AppIcon name="graduation-cap" size={32} class="mb-3 text-green-700" />
							<p class="font-semibold text-deep">School</p>
							<p class="text-sm text-muted mt-1">Quality education for children</p>
						</div>
						<div class="rounded-2xl bg-amber-50 border border-amber-100 p-5">
							<AppIcon name="cow" size={32} class="mb-3 text-amber-700" />
							<p class="font-semibold text-deep">Gaushala</p>
							<p class="text-sm text-muted mt-1">Care & sustainable products</p>
						</div>
						<div class="rounded-2xl bg-amber-50 border border-amber-100 p-5">
							<AppIcon name="leaf" size={32} class="mb-3 text-green-700" />
							<p class="font-semibold text-deep">Organic</p>
							<p class="text-sm text-muted mt-1">Herbal & natural farming</p>
						</div>
						<div class="rounded-2xl bg-green-50 border border-green-100 p-5">
							<AppIcon name="handshake" size={32} class="mb-3 text-amber-700" />
							<p class="font-semibold text-deep">Community</p>
							<p class="text-sm text-muted mt-1">Service & social welfare</p>
						</div>
					</div>
					<div class="mt-5 p-4 rounded-xl bg-deep text-amber-50 text-sm flex items-center justify-between gap-4">
						<span class="font-medium">Serving Patanda, Birbhum, West Bengal</span>
						<a href="/#contact" class="text-amber-200 hover:text-white underline underline-offset-2 shrink-0">Contact</a>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
