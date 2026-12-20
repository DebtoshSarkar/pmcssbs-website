<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import AppIcon from '#lib/components/ui/AppIcon.svelte';
	import { crossfade } from 'svelte/transition';

	const [send, receive] = crossfade({ duration: 300 });

	const features = [
		{
			icon: 'graduation-cap',
			titleKey: 'eduCardTitle',
			textKey: 'eduCardText'
		},
		{
			icon: 'cow',
			titleKey: 'gosalaCardTitle',
			textKey: 'gosalaCardText'
		},
		{
			icon: 'leaf',
			titleKey: 'agriCardTitle',
			textKey: 'agriCardText'
		}
	];
</script>

<section id="about" class="py-16 bg-white/50">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-12">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('sectionAbout')}</h2>
			<p class="text-muted">{t('aboutSubtitle')}</p>
		</div>

		<div class="grid md:grid-cols-3 gap-6">
			{#each features as feature, i}
				<div in:receive={{ key: i }} out:send class="h-full flex flex-col group">
					<Card class="h-full">
						<div class="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-700 text-2xl mb-4 group-hover:scale-110 transition-transform">
							<AppIcon name={feature.icon} size={26} />
						</div>
						<h3 class="text-lg font-bold text-deep mb-3">{t(feature.titleKey)}</h3>
						<p class="text-muted leading-relaxed flex-1">{t(feature.textKey)}</p>
					</Card>
				</div>
			{/each}
		</div>
	</div>
</section>


