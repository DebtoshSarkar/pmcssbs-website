<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
</script>

<section id="contact" class="py-16">
	<div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-10">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('contactTitle')}</h2>
		</div>

		<Card class="p-8 md:p-12">
			<p class="text-lg font-bold text-deep mb-3">{t('orgName')}</p>
			<p class="text-muted mb-4">📍 {t('contactAddress')}</p>
			<p class="text-muted mb-4">✉️ <a href="mailto:pcmsbs694@gmail.com" class="text-green-700 hover:underline">{t('contactEmail')}</a></p>
			<p class="text-muted mb-4">📞 {t('contactSchoolPhone')}</p>
			<p class="text-xs text-muted italic">{t('contactVerify')}</p>
		</Card>
	</div>
</section>


