<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import {
		generalApplications,
		eyePatients,
		dailyReports,
		statusBadgeClass
	} from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { crossfade } from 'svelte/transition';

	const [send, receive] = crossfade({ duration: 200 });

	let showPanel = $state(false);
	let activeOfficeTab = $state('applications');

	const tabs = [
		{ id: 'applications', key: 'tabApplications' },
		{ id: 'reports', key: 'tabReports' },
		{ id: 'eye', key: 'tabEye' }
	];

	function approve(kind, index) {
		const store = kind === 'generalApplications' ? generalApplications : eyePatients;
		if (store[index]) {
			store[index].status = 'Approved';
			store[index].reviewedAt = new Date().toISOString();
		}
	}

	function reject(kind, index) {
		const store = kind === 'generalApplications' ? generalApplications : eyePatients;
		if (store[index]) {
			store[index].status = 'Rejected';
			store[index].reviewedAt = new Date().toISOString();
		}
	}
</script>

<section id="head-office" class="py-16 bg-white/50">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="mb-8">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('headOfficeTitle')}</h2>
			<p class="text-muted">{t('headOfficeSubtitle')}</p>
			<div class="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-800 text-sm">
				<strong>{t('headOfficeDemoLimit').split(':')[0]}:</strong> {t('headOfficeDemoLimit').split(':').slice(1).join(':')}
			</div>
		</div>

		<div class="flex items-center justify-between mb-6">
			<div>
				<Button variant="ghost" onclick={() => (showPanel = !showPanel)}>
					{showPanel ? t('btnClosePanel') : t('btnOpenOfficePanel')}
				</Button>
			</div>
		</div>

		{#if showPanel}
			<div in:fly={{ y: 20, duration: 300 }} out:fly={{ y: 20, duration: 200 }}>
				<Card class="p-6 mb-6">
				<h3 class="text-lg font-bold text-deep mb-6">{t('officePanelTitle')}</h3>

				<div class="flex gap-2 mb-6 border-b border-line pb-4">
					{#each tabs as tab}
						<button
							onclick={() => (activeOfficeTab = tab.id)}
							class={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
								activeOfficeTab === tab.id
									? 'bg-green-700 text-white shadow-sm'
									: 'bg-white text-ink-700 border border-line hover:bg-green-50'
							}`}
						>
							{t(tab.key)}
						</button>
					{/each}
				</div>

				{#if activeOfficeTab === 'applications'}
					<div class="overflow-x-auto border rounded-xl border-line">
						<table class="w-full text-left text-sm">
							<thead>
								<tr class="bg-green-50 text-green-800 sticky top-0 z-10">
									<th class="p-3">{t('tableApplication')}</th>
									<th class="p-3">{t('tableName')}</th>
									<th class="p-3">{t('tableDeptInfo')}</th>
									<th class="p-3">{t('tableStatus')}</th>
									<th class="p-3">{t('tableDecision')}</th>
								</tr>
							</thead>
							<tbody>
								{#each generalApplications as app, i (i)}
									<tr class="border-b border-line hover:bg-green-50/50 in:receive={{ key: `app-${i}` }} out:send">
										<td class="p-3 font-mono text-xs">{app.applicationNo}</td>
										<td class="p-3">{app.name}</td>
										<td class="p-3">{app.department}</td>
										<td class="p-3">
											<Badge variant={app.status?.toLowerCase() === 'approved' ? 'approved' : app.status?.toLowerCase() === 'rejected' ? 'rejected' : 'pending'} size="sm">
												{app.status || t('statusPending')}
											</Badge>
										</td>
										<td class="p-3">
											{#if app.status === 'Pending'}
												<div class="flex gap-1">
													<Button variant="outline" size="xs" onclick={() => { event.stopPropagation(); approve('generalApplications', i) }}>
														{t('btnApprove')}
													</Button>
													<Button variant="danger" size="xs" onclick={() => { event.stopPropagation(); reject('generalApplications', i) }}>
														{t('btnReject')}
													</Button>
												</div>
											{:else}
												<span class="text-xs text-muted">—</span>
											{/if}
										</td>
									</tr>
								{:else}
									<tr><td colSpan="5" class="p-4 text-center text-muted">{t('noApplications')}</td></tr>
								{/each}
							</tbody>
						</table>
					</div>
				{:else if activeOfficeTab === 'reports'}
					<div class="overflow-x-auto border rounded-xl border-line">
						<table class="w-full text-left text-sm">
							<thead>
								<tr class="bg-green-50 text-green-800 sticky top-0 z-10">
									<th class="p-3">{t('tableEmployeeId')}</th>
									<th class="p-3">{t('tableDepartment')}</th>
									<th class="p-3">{t('tableWork')}</th>
									<th class="p-3">{t('tableBeneficiaries')}</th>
									<th class="p-3">{t('tableExpense')}</th>
								</tr>
							</thead>
							<tbody>
								{#each dailyReports as r, i (i)}
									<tr class="border-b border-line hover:bg-green-50/50 in:receive={{ key: `r-${i}` }} out:send">
										<td class="p-3 font-mono text-xs">{r.employeeId}</td>
										<td class="p-3">{r.department}</td>
										<td class="p-3">{r.work}</td>
										<td class="p-3">{r.beneficiaries}</td>
										<td class="p-3">₹{r.expense}</td>
									</tr>
								{:else}
									<tr><td colSpan="5" class="p-4 text-center text-muted">{t('noData')}</td></tr>
								{/each}
							</tbody>
						</table>
					</div>
				{:else if activeOfficeTab === 'eye'}
					<div class="overflow-x-auto border rounded-xl border-line">
						<table class="w-full text-left text-sm">
							<thead>
								<tr class="bg-green-50 text-green-800 sticky top-0 z-10">
									<th class="p-3">{t('tableApplication')}</th>
									<th class="p-3">{t('tablePatient')}</th>
									<th class="p-3">{t('tableEyeConcern')}</th>
									<th class="p-3">{t('tableCampDate')}</th>
									<th class="p-3">{t('tableStatus')}</th>
									<th class="p-3">{t('tableDecision')}</th>
								</tr>
							</thead>
							<tbody>
								{#each eyePatients as p, i (i)}
									<tr class="border-b border-line hover:bg-green-50/50 in:receive={{ key: `eye-${i}` }} out:send">
										<td class="p-3 font-mono text-xs">{p.applicationNo}</td>
										<td class="p-3">{p.patient}</td>
										<td class="p-3">{p.concern}</td>
										<td class="p-3">{p.campDate}</td>
										<td class="p-3">
											<Badge variant={p.status?.toLowerCase() === 'approved' ? 'approved' : p.status?.toLowerCase() === 'rejected' ? 'rejected' : 'pending'} size="sm">
												{p.status || t('statusPending')}
											</Badge>
										</td>
										<td class="p-3">
											{#if p.status === 'Pending'}
												<div class="flex gap-1">
													<Button variant="outline" size="xs" onclick={() => { event.stopPropagation(); approve('eyePatients', i) }}>
														{t('btnApprove')}
													</Button>
													<Button variant="danger" size="xs" onclick={() => { event.stopPropagation(); reject('eyePatients', i) }}>
														{t('btnReject')}
													</Button>
												</div>
											{:else}
												<span class="text-xs text-muted">—</span>
											{/if}
										</td>
									</tr>
								{:else}
									<tr><td colSpan="6" class="p-4 text-center text-muted">{t('noApplications')}</td></tr>
								{/each}
							</tbody>
						</table>
					</div>
				{/if}
			</Card>
			</div>
		{/if}
	</div>
</section>




