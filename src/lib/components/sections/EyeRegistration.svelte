<script>
	import { generateApplicationNo } from '#lib/data/translations.js';
	import { locale, t, eyePatients as eyeStore } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let msg = $state('');

	const concerns = [
		t('concernFar'),
		t('concernNear'),
		t('concernBlur'),
		t('concernPain'),
		t('concernOther')
	];

	let consent = $state(false);

	function handleSubmit(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const data = Object.fromEntries(fd);
		data.created = new Date().toLocaleString(locale.value === 'bn' ? 'bn-BD' : locale.value === 'hi' ? 'hi-IN' : 'en-IN');
		data.applicationNo = generateApplicationNo('EYE');
		data.status = 'Pending';
		data.consent = data.consent === 'on';

		eyeStore.push(data);
		msg = t('msgEyeRegSaved', { no: data.applicationNo });
		e.currentTarget.reset();
		consent = false;
		setTimeout(() => (msg = ''), 6000);
	}
</script>

<section id="eye-registration" class="py-16 bg-white/50">
	<div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-8">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('eyeRegTitle')}</h2>
			<p class="text-muted">{t('eyeRegSubtitle')}</p>
		</div>

		<Card class="p-6 md:p-8">
			<form onsubmit={handleSubmit} class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<Input label={t('labelPatientName')} name="patient" required />
				<Input label={t('labelAge')} type="number" name="age" min="0" max="120" />
				<Input label={t('labelPatientPhone')} type="tel" name="phone" required />
				<Input label={t('labelVillage')} name="address" required />
				<div class="md:col-span-2">
					<label for="concern" class="block text-sm font-semibold text-ink-800 mb-1.5">{t('labelEyeConcern')}</label>
					<select id="concern" name="concern" class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none">
						{#each concerns as c}
							<option value={c}>{c}</option>
						{/each}
					</select>
				</div>
				<div>
					<Input label={t('labelCampDate')} type="date" name="campDate" />
				</div>
				<div class="md:col-span-2 flex items-start gap-3">
					<input
						id="consent"
						type="checkbox"
						name="consent"
						required
						bind:checked={consent}
						class="w-4 h-4 text-green-600 rounded border-green-300 focus:ring-green-500 mt-0.5"
					>
					<label for="consent" class="text-sm text-muted leading-relaxed cursor-pointer">
						{t('labelConsent')}
					</label>
				</div>

				<div class="md:col-span-2 pt-2">
					<Button type="submit" variant="primary" class="w-full">
						{t('btnSubmitEye')}
					</Button>
				</div>
			</form>

			{#if msg}
				<div class="mt-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
					{msg}
				</div>
			{/if}

			<div class="mt-8 p-4 rounded-xl border border-line bg-green-50/30">
				<p class="text-sm text-green-800/80">
					🔒 {t('eyeConfidentiality')}
				</p>
			</div>
		</Card>
	</div>
</section>




