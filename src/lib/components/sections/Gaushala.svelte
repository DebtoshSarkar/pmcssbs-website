<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import AppIcon from '#lib/components/ui/AppIcon.svelte';
</script>

<section id="gosala" class="py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-12">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('gosalaSectionTitle')}</h2>
		</div>

		<div class="grid md:grid-cols-3 gap-6">
			<Card class="h-full flex flex-col group">
				<div class="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
					<AppIcon name="cow" size={28} class="text-green-700" />
				</div>
				<h3 class="text-lg font-bold text-deep mb-3">{t('gosalaServiceTitle')}</h3>
				<p class="text-muted leading-relaxed flex-1">{t('gosalaServiceText')}</p>
			</Card>
			<Card class="h-full flex flex-col group">
				<div class="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
					<AppIcon name="wheat" size={28} class="text-green-700" />
				</div>
				<h3 class="text-lg font-bold text-deep mb-3">{t('compostTitle')}</h3>
				<p class="text-muted leading-relaxed flex-1">{t('compostText')}</p>
			</Card>
			<Card class="h-full flex flex-col group">
				<div class="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
					<AppIcon name="trees" size={28} class="text-green-700" />
				</div>
				<h3 class="text-lg font-bold text-deep mb-3">{t('herbalGardenTitle')}</h3>
				<p class="text-muted leading-relaxed flex-1">{t('herbalGardenText')}</p>
			</Card>
		</div>
	</div>
</section>


