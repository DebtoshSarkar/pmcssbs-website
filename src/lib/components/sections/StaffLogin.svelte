<script>
	import { t } from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let loginMsg = $state('');

	function handleLogin(e) {
		e.preventDefault();
		loginMsg = t('msgStaffLoginDemo');
		e.currentTarget.reset();
		setTimeout(() => (loginMsg = ''), 6000);
	}
</script>

<section id="staff-login" class="py-16">
	<div class="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-10">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('staffLogin')}</h2>
			<p class="text-muted">{t('staffPortalSubtitle')}</p>
		</div>

		<Card class="p-6 md:p-8">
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
	</div>
</section>
