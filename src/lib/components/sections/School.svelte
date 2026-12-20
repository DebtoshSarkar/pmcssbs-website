<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import AppIcon from '#lib/components/ui/AppIcon.svelte';
</script>

<section id="school" class="py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid md:grid-cols-2 gap-8 items-start">
			<div>
				<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('schoolTitle')}</h2>
				<p class="text-muted text-sm">{t('schoolSubtitle')}</p>
				<div class="mt-8">
					<Card class="p-6">
						<h3 class="text-lg font-bold text-deep mb-3 flex items-center gap-2">
							<AppIcon name="notebook-pen" size={20} class="text-green-700" />
							{t('schoolAdmissionTitle')}
						</h3>
						<p class="text-muted mb-4">{t('schoolAdmissionText')}</p>
						<p class="text-sm font-medium text-ink mb-4">
							<AppIcon name="map-pin" size={18} class="text-green-700" />
							{t('schoolAddress')}
						</p>
						<Button href="/#admission" variant="primary">
							{t('btnApply')}
						</Button>
					</Card>
				</div>
			</div>

			<div>
				<Card class="p-6">
					<h3 class="text-lg font-bold text-deep mb-4 flex items-center gap-2">
						<AppIcon name="school" size={20} class="text-green-700" />
						{t('schoolDepartments')}
					</h3>
					<ul class="space-y-2">
						{#each t('schoolDeptList') as item}
							<li class="flex items-center gap-3 text-sm text-muted">
								<span class="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0"></span>
								{item}
							</li>
						{/each}
					</ul>
				</Card>
			</div>
		</div>
	</div>
</section>


