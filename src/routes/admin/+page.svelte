<script>
	import { enhance } from '$app/forms';
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let { data, form } = $props();

	let tab = $state('admissions');
	const tabs = [
		{ id: 'admissions', label: 'Admissions' },
		{ id: 'public', label: 'Public Applications' },
		{ id: 'eye', label: 'Eye Camp' },
		{ id: 'orders', label: 'Product Orders' },
		{ id: 'messages', label: 'Messages' },
		{ id: 'reports', label: 'Daily Reports' }
	];

	function fmt(v) {
		if (!v) return '';
		const d = new Date(v);
		return Number.isNaN(d.getTime()) ? v : d.toLocaleString();
	}

	function statusClass(s) {
		s = String(s || '').toLowerCase();
		if (['approved', 'fulfilled', 'contacted'].includes(s)) return 'bg-green-100 text-green-800 border-green-200';
		if (['rejected', 'cancelled'].includes(s)) return 'bg-red-100 text-red-800 border-red-200';
		return 'bg-amber-100 text-amber-800 border-amber-200';
	}
</script>

<svelte:head>
	<title>Admin Dashboard | PCMSBS</title>
</svelte:head>

<section class="py-10">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
			<div>
				<p class="text-sm text-muted mb-1">Signed in as {data.user.name} ({data.user.role})</p>
				<h1 class="text-2xl md:text-3xl font-bold text-deep">Office Dashboard</h1>
				<p class="text-muted mt-1">Review applications, messages, orders, and staff reports.</p>
			</div>
			<form method="POST" action="/logout">
				<Button type="submit" variant="outline">Sign out</Button>
			</form>
		</div>

		<div class="grid grid-cols-2 md:grid-cols-6 gap-3 mb-8">
			<div class="rounded-xl bg-white border border-line p-4"><p class="text-xs text-muted">Admissions</p><p class="text-2xl font-bold text-deep">{data.admissions.length}</p></div>
			<div class="rounded-xl bg-white border border-line p-4"><p class="text-xs text-muted">Public apps</p><p class="text-2xl font-bold text-deep">{data.publicApplications.length}</p></div>
			<div class="rounded-xl bg-white border border-line p-4"><p class="text-xs text-muted">Eye camp</p><p class="text-2xl font-bold text-deep">{data.eyeRegistrations.length}</p></div>
			<div class="rounded-xl bg-white border border-line p-4"><p class="text-xs text-muted">Orders</p><p class="text-2xl font-bold text-deep">{data.productOrders.length}</p></div>
			<div class="rounded-xl bg-white border border-line p-4"><p class="text-xs text-muted">Messages</p><p class="text-2xl font-bold text-deep">{data.contactMessages.length}</p></div>
			<div class="rounded-xl bg-white border border-line p-4"><p class="text-xs text-muted">Reports</p><p class="text-2xl font-bold text-deep">{data.dailyReports.length}</p></div>
		</div>

		<div class="flex gap-2 mb-6 border-b border-line pb-3 overflow-x-auto">
			{#each tabs as t}
				<button
					onclick={() => (tab = t.id)}
					class={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${tab === t.id ? 'bg-green-700 text-white' : 'bg-white text-ink-700 border border-line hover:bg-green-50'}`}
				>{t.label}</button>
			{/each}
		</div>

		{#if tab === 'admissions'}
			<Card class="overflow-x-auto p-0">
				<table class="w-full text-left text-sm">
					<thead><tr class="bg-green-50 text-green-900 border-b border-line">
						<th class="p-3">App No</th><th class="p-3">Student</th><th class="p-3">Class</th><th class="p-3">Guardian</th><th class="p-3">Phone</th><th class="p-3">Status</th><th class="p-3">Action</th>
					</tr></thead>
					<tbody>
						{#each data.admissions as row}
							<tr class="border-b border-line/70 align-top">
								<td class="p-3 font-mono text-xs">{row.applicationNo}</td>
								<td class="p-3">{row.studentName}<div class="text-xs text-muted">{fmt(row.createdAt)}</div></td>
								<td class="p-3">{row.className}</td>
								<td class="p-3">{row.guardianName}</td>
								<td class="p-3">{row.phone}</td>
								<td class="p-3"><span class={`inline-flex px-2 py-1 rounded-full border text-xs font-semibold ${statusClass(row.status)}`}>{row.status}</span></td>
								<td class="p-3">
									<form method="POST" action="?/updateStatus" use:enhance class="flex gap-1 flex-wrap">
										<input type="hidden" name="kind" value="admission" />
										<input type="hidden" name="id" value={row.id} />
										<button name="status" value="approved" class="px-2 py-1 text-xs rounded border border-green-300 text-green-800 hover:bg-green-50">Approve</button>
										<button name="status" value="rejected" class="px-2 py-1 text-xs rounded border border-red-300 text-red-800 hover:bg-red-50">Reject</button>
									</form>
								</td>
							</tr>
						{:else}
							<tr><td colspan="7" class="p-6 text-center text-muted">No admissions yet.</td></tr>
						{/each}
					</tbody>
				</table>
			</Card>
		{:else if tab === 'public'}
			<Card class="overflow-x-auto p-0">
				<table class="w-full text-left text-sm">
					<thead><tr class="bg-green-50 text-green-900 border-b border-line">
						<th class="p-3">App No</th><th class="p-3">Name</th><th class="p-3">Department</th><th class="p-3">Phone</th><th class="p-3">Details</th><th class="p-3">Status</th><th class="p-3">Action</th>
					</tr></thead>
					<tbody>
						{#each data.publicApplications as row}
							<tr class="border-b border-line/70 align-top">
								<td class="p-3 font-mono text-xs">{row.applicationNo}</td>
								<td class="p-3">{row.name}<div class="text-xs text-muted">{fmt(row.createdAt)}</div></td>
								<td class="p-3">{row.department}</td>
								<td class="p-3">{row.phone}</td>
								<td class="p-3 max-w-xs whitespace-pre-wrap">{row.details || ''}</td>
								<td class="p-3"><span class={`inline-flex px-2 py-1 rounded-full border text-xs font-semibold ${statusClass(row.status)}`}>{row.status}</span></td>
								<td class="p-3">
									<form method="POST" action="?/updateStatus" use:enhance class="flex gap-1 flex-wrap">
										<input type="hidden" name="kind" value="public" />
										<input type="hidden" name="id" value={row.id} />
										<button name="status" value="approved" class="px-2 py-1 text-xs rounded border border-green-300 text-green-800 hover:bg-green-50">Approve</button>
										<button name="status" value="rejected" class="px-2 py-1 text-xs rounded border border-red-300 text-red-800 hover:bg-red-50">Reject</button>
									</form>
								</td>
							</tr>
						{:else}
							<tr><td colspan="7" class="p-6 text-center text-muted">No public applications yet.</td></tr>
						{/each}
					</tbody>
				</table>
			</Card>
		{:else if tab === 'eye'}
			<Card class="overflow-x-auto p-0">
				<table class="w-full text-left text-sm">
					<thead><tr class="bg-green-50 text-green-900 border-b border-line">
						<th class="p-3">App No</th><th class="p-3">Patient</th><th class="p-3">Phone</th><th class="p-3">Concern</th><th class="p-3">Camp date</th><th class="p-3">Status</th><th class="p-3">Action</th>
					</tr></thead>
					<tbody>
						{#each data.eyeRegistrations as row}
							<tr class="border-b border-line/70 align-top">
								<td class="p-3 font-mono text-xs">{row.applicationNo}</td>
								<td class="p-3">{row.patientName}<div class="text-xs text-muted">{row.age ? `Age ${row.age}` : ''} {row.address ? `• ${row.address}` : ''}</div></td>
								<td class="p-3">{row.phone}</td>
								<td class="p-3">{row.concern || ''}</td>
								<td class="p-3">{row.campDate || ''}</td>
								<td class="p-3"><span class={`inline-flex px-2 py-1 rounded-full border text-xs font-semibold ${statusClass(row.status)}`}>{row.status}</span></td>
								<td class="p-3">
									<form method="POST" action="?/updateStatus" use:enhance class="flex gap-1 flex-wrap">
										<input type="hidden" name="kind" value="eye" />
										<input type="hidden" name="id" value={row.id} />
										<button name="status" value="approved" class="px-2 py-1 text-xs rounded border border-green-300 text-green-800 hover:bg-green-50">Approve</button>
										<button name="status" value="rejected" class="px-2 py-1 text-xs rounded border border-red-300 text-red-800 hover:bg-red-50">Reject</button>
									</form>
								</td>
							</tr>
						{:else}
							<tr><td colspan="7" class="p-6 text-center text-muted">No eye camp registrations yet.</td></tr>
						{/each}
					</tbody>
				</table>
			</Card>
		{:else if tab === 'orders'}
			<Card class="overflow-x-auto p-0">
				<table class="w-full text-left text-sm">
					<thead><tr class="bg-green-50 text-green-900 border-b border-line">
						<th class="p-3">Date</th><th class="p-3">Name</th><th class="p-3">Phone</th><th class="p-3">Details</th><th class="p-3">Status</th><th class="p-3">Action</th>
					</tr></thead>
					<tbody>
						{#each data.productOrders as row}
							<tr class="border-b border-line/70 align-top">
								<td class="p-3 text-xs text-muted">{fmt(row.createdAt)}</td>
								<td class="p-3">{row.name}</td>
								<td class="p-3">{row.phone}</td>
								<td class="p-3 max-w-sm whitespace-pre-wrap">{row.details}</td>
								<td class="p-3"><span class={`inline-flex px-2 py-1 rounded-full border text-xs font-semibold ${statusClass(row.status)}`}>{row.status}</span></td>
								<td class="p-3">
									<form method="POST" action="?/updateStatus" use:enhance class="flex gap-1 flex-wrap">
										<input type="hidden" name="kind" value="order" />
										<input type="hidden" name="id" value={row.id} />
										<button name="status" value="contacted" class="px-2 py-1 text-xs rounded border border-green-300 text-green-800 hover:bg-green-50">Contacted</button>
										<button name="status" value="fulfilled" class="px-2 py-1 text-xs rounded border border-green-300 text-green-800 hover:bg-green-50">Fulfilled</button>
									</form>
								</td>
							</tr>
						{:else}
							<tr><td colspan="6" class="p-6 text-center text-muted">No product orders yet.</td></tr>
						{/each}
					</tbody>
				</table>
			</Card>
		{:else if tab === 'messages'}
			<Card class="overflow-x-auto p-0">
				<table class="w-full text-left text-sm">
					<thead><tr class="bg-green-50 text-green-900 border-b border-line">
						<th class="p-3">Date</th><th class="p-3">Name</th><th class="p-3">Contact</th><th class="p-3">Subject</th><th class="p-3">Message</th>
					</tr></thead>
					<tbody>
						{#each data.contactMessages as row}
							<tr class="border-b border-line/70 align-top">
								<td class="p-3 text-xs text-muted whitespace-nowrap">{fmt(row.createdAt)}</td>
								<td class="p-3">{row.name}</td>
								<td class="p-3 text-xs text-muted">{row.phone || ''}{row.phone && row.email ? ' / ' : ''}{row.email || ''}</td>
								<td class="p-3">{row.subject || ''}</td>
								<td class="p-3 max-w-md whitespace-pre-wrap">{row.message}</td>
							</tr>
						{:else}
							<tr><td colspan="5" class="p-6 text-center text-muted">No messages yet.</td></tr>
						{/each}
					</tbody>
				</table>
			</Card>
		{:else if tab === 'reports'}
			<div class="grid lg:grid-cols-3 gap-6">
				<Card class="p-6 lg:col-span-1 h-fit">
					<h2 class="text-lg font-bold text-deep mb-4">Submit daily report</h2>
					<form method="POST" action="?/createReport" use:enhance class="space-y-3">
						<Input label="Employee ID / Name" name="employeeId" value={data.user.email} required />
						<div class="space-y-1.5">
							<label for="report-dept" class="block text-sm font-semibold text-ink-800">Department</label>
							<select id="report-dept" name="department" required class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500">
								<option>School</option>
								<option>Community Service</option>
								<option>Gaushala</option>
								<option>Agriculture & Herbal Garden</option>
								<option>Shop & Product Sales</option>
								<option>Health Camp</option>
								<option>Eye Camp</option>
							</select>
						</div>
						<Input label="Work description" name="work" as="textarea" rows="3" required />
						<Input label="Beneficiaries / quantity" name="beneficiaries" type="number" min="0" />
						<Input label="Expense (INR)" name="expense" type="number" min="0" />
						<Button type="submit" variant="primary" class="w-full">Save report</Button>
						{#if form?.reportOk}
							<p class="text-sm text-green-700">Report saved.</p>
						{:else if form?.reportError}
							<p class="text-sm text-red-700">{form.reportError}</p>
						{/if}
					</form>
				</Card>
				<Card class="overflow-x-auto p-0 lg:col-span-2">
					<table class="w-full text-left text-sm">
						<thead><tr class="bg-green-50 text-green-900 border-b border-line">
							<th class="p-3">Date</th><th class="p-3">Staff</th><th class="p-3">Department</th><th class="p-3">Work</th><th class="p-3">Beneficiaries</th><th class="p-3">Expense</th>
						</tr></thead>
						<tbody>
							{#each data.dailyReports as row}
								<tr class="border-b border-line/70 align-top">
									<td class="p-3 text-xs text-muted whitespace-nowrap">{fmt(row.createdAt)}</td>
									<td class="p-3">{row.employeeId}</td>
									<td class="p-3">{row.department}</td>
									<td class="p-3 max-w-sm whitespace-pre-wrap">{row.work}</td>
									<td class="p-3">{row.beneficiaries ?? ''}</td>
									<td class="p-3">{row.expense ?? ''}</td>
								</tr>
							{:else}
								<tr><td colspan="6" class="p-6 text-center text-muted">No reports yet.</td></tr>
							{/each}
						</tbody>
					</table>
				</Card>
			</div>
		{/if}
	</div>
</section>
