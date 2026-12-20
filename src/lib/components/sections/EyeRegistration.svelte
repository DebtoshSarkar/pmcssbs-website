<script>
	import { t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let msg = $state('');
	let msgType = $state('info');
	let submitting = $state(false);
	let consent = $state(false);

	const concerns = $derived([
		t('concernFar'),
		t('concernNear'),
		t('concernBlur'),
		t('concernPain'),
		t('concernOther')
	]);

	async function handleSubmit(e) {
		e.preventDefault();
		msg = '';
		submitting = true;
		const form = e.currentTarget;
		const fd = new FormData(form);
		const payload = {
			type: 'eye',
			patientName: fd.get('patient'),
			age: fd.get('age'),
			phone: fd.get('phone'),
			address: fd.get('address'),
			concern: fd.get('concern'),
			campDate: fd.get('campDate'),
			consent: consent
		};
		try {
			const res = await fetch('/api/submit', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(payload)
			});
			const data = await res.json();
			if (!res.ok || !data.ok) throw new Error(data.error || 'Submission failed');
			msg = t('msgEyeRegSaved', { no: data.applicationNo || '' });
			msgType = 'success';
			form.reset();
			consent = false;
		} catch (err) {
			msg = err.message || 'Something went wrong. Please try again.';
			msgType = 'error';
		} finally {
			submitting = false;
		}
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
					<Button type="submit" variant="primary" class="w-full" disabled={submitting}>
						{submitting ? 'Submitting...' : t('btnSubmitEye')}
					</Button>
				</div>
			</form>

			{#if msg}
				<div class={`mt-6 p-4 rounded-lg text-sm ${msgType === 'success' ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'}`} role="status">
					{msg}
				</div>
			{/if}

			<div class="mt-8 p-4 rounded-xl border border-line bg-green-50/30">
				<p class="text-sm text-green-800/80">
					{t('eyeConfidentiality')}
				</p>
			</div>
		</Card>
	</div>
</section>
