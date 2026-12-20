<script>
	import { t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let msg = $state('');
	let msgType = $state('info');
	let submitting = $state(false);

	async function handleSubmit(e) {
		e.preventDefault();
		msg = '';
		submitting = true;
		const form = e.currentTarget;
		const fd = new FormData(form);
		const payload = {
			type: 'public',
			name: fd.get('name'),
			phone: fd.get('phone'),
			department: fd.get('department'),
			submittedBy: fd.get('submittedBy'),
			details: fd.get('details')
		};
		try {
			const res = await fetch('/api/submit', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(payload)
			});
			const data = await res.json();
			if (!res.ok || !data.ok) throw new Error(data.error || 'Submission failed');
			msg = t('msgGeneralRegSaved', { no: data.applicationNo || '' });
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

<section id="public-registration" class="py-16">
	<div class="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-8">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('publicRegTitle')}</h2>
			<p class="text-muted">{t('publicRegSubtitle')}</p>
		</div>

		<Card class="p-6 md:p-8">
			<div class="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-100">
				<p class="text-sm text-amber-800">
					<strong>{t('publicRegPolicy')}</strong> {t('publicRegPolicyText')}
				</p>
			</div>

			<form onsubmit={handleSubmit} class="grid grid-cols-1 md:grid-cols-2 gap-6">
				<Input label={t('labelApplicantName')} name="name" required />
				<Input label={t('labelApplicantPhone')} type="tel" name="phone" required />
				<div class="md:col-span-2">
					<label for="department" class="block text-sm font-semibold text-ink-800 mb-1.5">{t('labelDepartment')}</label>
					<select id="department" name="department" required class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none">
						<option value="">{t('labelDepartment')}</option>
						<option value={t('deptSchool')}>{t('deptSchool')}</option>
						<option value={t('deptCommunity')}>{t('deptCommunity')}</option>
						<option value={t('deptGosala')}>{t('deptGosala')}</option>
						<option value={t('deptAgriculture')}>{t('deptAgriculture')}</option>
						<option value={t('deptShop')}>{t('deptShop')}</option>
						<option value={t('deptHealth')}>{t('deptHealth')}</option>
						<option value={t('deptEye')}>{t('deptEye')}</option>
					</select>
				</div>
				<div class="md:col-span-2">
					<label for="submittedBy" class="block text-sm font-semibold text-ink-800 mb-1.5">{t('labelSubmittedBy')}</label>
					<select id="submittedBy" name="submittedBy" class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none">
						<option value={t('optSelf')}>{t('optSelf')}</option>
						<option value={t('optStaff')}>{t('optStaff')}</option>
					</select>
				</div>
				<div class="md:col-span-2">
					<Input label={t('labelDetails')} as="textarea" rows="3" name="details" />
				</div>

				<div class="md:col-span-2 pt-2">
					<Button type="submit" variant="primary" class="w-full" disabled={submitting}>
						{submitting ? 'Submitting...' : t('btnSubmitApplication')}
					</Button>
				</div>
			</form>

			{#if msg}
				<div class={`mt-6 p-4 rounded-lg text-sm ${msgType === 'success' ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'}`} role="status">
					{msg}
				</div>
			{/if}
		</Card>
	</div>
</section>
