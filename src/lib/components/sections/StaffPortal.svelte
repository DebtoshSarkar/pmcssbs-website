<script>
	import { locale, t } from '#lib/data/translations.js';
	import { dailyReports as reportsStore } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let loginMsg = $state('');
	let reportMsg = $state('');

	const departments = [
		t('deptSchool'),
		t('deptCommunity'),
		t('deptGosala'),
		t('deptAgriculture'),
		t('deptShop'),
		t('deptHealth'),
		t('deptEye')
	];

	function handleLogin(e) {
		e.preventDefault();
		loginMsg = t('msgStaffLoginDemo');
		e.currentTarget.reset();
		setTimeout(() => (loginMsg = ''), 6000);
	}

	function handleReport(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		reportsStore.push(Object.fromEntries(fd));
		reportMsg = t('msgReportSaved');
		e.currentTarget.reset();
		setTimeout(() => (reportMsg = ''), 6000);
	}
</script>

<section id="staff-portal" class="py-16">
	<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-10">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('staffPortalTitle')}</h2>
			<p class="text-muted">{t('staffPortalSubtitle')}</p>
		</div>

		<div class="grid md:grid-cols-2 gap-8">
			<Card class="p-6 md:p-8">
				<h3 class="text-lg font-bold text-deep mb-4">{t('staffLogin')}</h3>
				<form onsubmit={handleLogin} class="space-y-3">
					<Input label={t('labelEmployeeId')} name="employeeId" placeholder="আপনার কর্মচারী ID" required />
					<Input label={t('labelPassword')} type="password" name="password" placeholder="পাসওয়ার্ড" required />
					<div class="pt-2">
						<Button type="submit" variant="primary" class="w-full">
							{t('btnLogin')}
						</Button>
					</div>
				</form>
				{#if loginMsg}
					<div class="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-100 text-amber-800 text-sm">
						{loginMsg}
					</div>
				{/if}
			</Card>

			<Card class="p-6 md:p-8">
				<h3 class="text-lg font-bold text-deep mb-4">{t('dailyReport')}</h3>
				<form onsubmit={handleReport} class="space-y-3">
					<Input label={t('labelEmployeeId')} name="employeeId" required />
					<div class="space-y-1">
						<label for="department" class="block text-xs font-semibold text-ink-800">{t('labelDepartment')}</label>
						<select id="department" name="department" required class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2 text-sm focus:ring-2 focus:ring-green-500">
							{#each departments as d}
								<option value={d}>{d}</option>
							{/each}
						</select>
					</div>
					<Input label={t('labelWorkDescription')} as="textarea" rows="3" name="work" required />
					<Input label={t('labelBeneficiaries')} name="beneficiaries" type="number" min="0" />
					<Input label={t('labelExpense')} type="number" name="expense" min="0" />
					<div class="pt-2">
						<Button type="submit" variant="gold" class="w-full">
							{t('btnSubmitReport')}
						</Button>
					</div>
				</form>
				{#if reportMsg}
					<div class="mt-4 p-3 rounded-lg bg-green-50 border border-green-200 text-green-800 text-sm">
						{reportMsg}
					</div>
				{/if}
			</Card>
		</div>
	</div>
</section>




