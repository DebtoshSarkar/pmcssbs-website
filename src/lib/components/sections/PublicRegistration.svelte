<script>
	import { generateApplicationNo } from '#lib/data/translations.js';
	import { locale, t, generalApplications as appStore } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';

	let msg = $state('');

	const departments = [
		{ value: '', label: t('labelDepartment') === 'বিভাগ *' ? 'বিভাগ নির্বাচন' : 'Select Department' },
		{ value: t('deptSchool'), label: t('deptSchool') },
		{ value: t('deptCommunity'), label: t('deptCommunity') },
		{ value: t('deptGosala'), label: t('deptGosala') },
		{ value: t('deptAgriculture'), label: t('deptAgriculture') },
		{ value: t('deptShop'), label: t('deptShop') },
		{ value: t('deptHealth'), label: t('deptHealth') },
		{ value: t('deptEye'), label: t('deptEye') }
	];

	function handleSubmit(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const data = Object.fromEntries(fd);
		data.created = new Date().toLocaleString(locale.value === 'bn' ? 'bn-BD' : locale.value === 'hi' ? 'hi-IN' : 'en-IN');
		data.applicationNo = generateApplicationNo('PCMS');
		data.status = 'Pending';

		appStore.push(data);
		msg = t('msgGeneralRegSaved', { no: data.applicationNo });
		e.currentTarget.reset();
		setTimeout(() => (msg = ''), 6000);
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
						{#each departments as dept}
							<option value={dept.value}>{dept.label}</option>
						{/each}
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
					<Button type="submit" variant="primary" class="w-full">
						{t('btnSubmitApplication')}
					</Button>
				</div>
			</form>

			{#if msg}
				<div class="mt-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
					{msg}
				</div>
			{/if}
		</Card>
	</div>
</section>




