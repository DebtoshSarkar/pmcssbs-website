<script>
	import { t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { fly } from 'svelte/transition';

	let msg = $state('');
	let msgType = $state('info');
	let submitting = $state(false);

	const classOptions = $derived([
		{ value: '', label: t('selectClass') },
		{ value: t('optNursery'), label: t('optNursery') },
		{ value: t('optLkg'), label: t('optLkg') },
		{ value: t('optUkg'), label: t('optUkg') },
		{ value: t('optClass1'), label: t('optClass1') },
		{ value: t('optOther'), label: t('optOther') }
	]);

	async function handleSubmit(e) {
		e.preventDefault();
		msg = '';
		submitting = true;
		const form = e.currentTarget;
		const fd = new FormData(form);
		const payload = {
			type: 'admission',
			studentName: fd.get('student'),
			dob: fd.get('dob'),
			className: fd.get('class'),
			guardianName: fd.get('guardian'),
			phone: fd.get('phone'),
			email: fd.get('email'),
			address: fd.get('address')
		};
		try {
			const res = await fetch('/api/submit', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(payload)
			});
			const data = await res.json();
			if (!res.ok || !data.ok) throw new Error(data.error || 'Submission failed');
			msg = t('msgAdmissionSaved') + (data.applicationNo ? ` (Ref: ${data.applicationNo})` : '');
			msgType = 'success';
			form.reset();
		} catch (err) {
			msg = err.message || 'Something went wrong. Please try again.';
			msgType = 'error';
		} finally {
			submitting = false;
		}
	}
</script>

<section id="admission" class="py-16 bg-white/50">
	<div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-10">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('admissionTitle')}</h2>
			<p class="text-muted">{t('admissionSubtitle')}</p>
		</div>

		<Card class="p-8 md:p-12 shadow-md">
			<form onsubmit={handleSubmit} class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div class="md:col-span-2">
					<Input label={t('labelStudentName')} name="student" required />
				</div>
				<div>
					<Input label={t('labelDob')} type="date" name="dob" />
				</div>
				<div>
					<label for="class-select" class="block text-sm font-semibold text-ink-800 mb-1.5">{t('labelClass')}</label>
					<select
						id="class-select"
						name="class"
						required
						class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
					>
						{#each classOptions as opt}
							<option value={opt.value}>{opt.label}</option>
						{/each}
					</select>
				</div>
				<div class="md:col-span-2">
					<Input label={t('labelGuardianName')} name="guardian" required />
				</div>
				<div class="md:col-span-2">
					<Input label={t('labelPhone')} type="tel" inputmode="tel" name="phone" required />
				</div>
				<div>
					<Input label={t('labelEmail')} type="email" name="email" />
				</div>
				<div class="md:col-span-2">
					<Input label={t('labelAddress')} as="textarea" rows="2" name="address" />
				</div>

				<div class="md:col-span-2 flex gap-3 pt-2">
					<Button type="submit" variant="primary" disabled={submitting}>
						{submitting ? 'Submitting...' : t('btnSubmit')}
					</Button>
					<Button type="reset" variant="light">
						{t('btnReset')}
					</Button>
				</div>
			</form>

			{#if msg}
				<div
					in:fly={{ y: -20, duration: 300 }}
					class={`mt-6 p-4 rounded-xl text-sm ${
						msgType === 'success'
							? 'bg-green-50 text-green-800 border border-green-200'
							: 'bg-red-50 text-red-800 border border-red-200'
					}`}
					role="status"
					aria-live="polite"
				>
					{msg}
				</div>
			{/if}
		</Card>
	</div>
</section>
