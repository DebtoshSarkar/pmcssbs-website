<script>
	import { locale, t } from '#lib/stores/index.svelte.js';
	import {
		students,
		attendance,
		fees,
		marks,
		notices,
		statusBadgeClass,
		formatDate
	} from '#lib/stores/index.svelte.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { crossfade } from 'svelte/transition';

	const [send, receive] = crossfade({ duration: 200 });

	let activeTab = $state('students');
	let showPanel = $state(false);

	const tabs = [
		{ id: 'students', key: 'tabStudents' },
		{ id: 'attendance', key: 'tabAttendance' },
		{ id: 'fees', key: 'tabFees' },
		{ id: 'marks', key: 'tabMarks' },
		{ id: 'notices', key: 'tabNotices' }
	];

	// Form states
	let newStudent = { name: '', class: classNamePlaceholder(), guardian: '', phone: '' };
	let newAttendance = { date: '', name: '', class: '', status: 'উপস্থিত' };
	let newFee = { name: '', month: '', amount: '', date: '' };
	let newMark = { name: '', class: '', subject: '', marks: '', total: '' };
	let newNotice = { title: '', body: '' };

	function classNamePlaceholder() {
		return '';
	}

	function addStudent(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		students.push({ ...Object.fromEntries(fd) });
		e.currentTarget.reset();
	}

	function addAttendance(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		attendance.push({ ...Object.fromEntries(fd) });
		e.currentTarget.reset();
	}

	function addFee(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		fees.push({ ...Object.fromEntries(fd) });
		e.currentTarget.reset();
	}

	function addMark(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		marks.push({ ...Object.fromEntries(fd) });
		e.currentTarget.reset();
	}

	function addNotice(e) {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		notices.push({ ...Object.fromEntries(fd) });
		e.currentTarget.reset();
	}

	function renderTable(items, columns, emptyMsgKey = 'noData') {
		if (!items.length) {
			return `<p class="muted text-center py-4">${t(emptyMsgKey)}</p>`;
		}
		return null; // Svelte handles rendering in markup below
	}
</script>

<section id="schoolwork" class="py-16">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="mb-8">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('adminTitle')}</h2>
			<p class="text-muted">{t('adminSubtitle')}</p>
			<div class="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-800 text-sm">
				<strong>{t('adminImportant').split(':')[0]}:</strong> {t('adminImportant').split(':').slice(1).join(':')}
			</div>
		</div>

		<div class="flex items-center justify-between mb-6">
			<div>
				<Button variant="ghost" onclick={() => (showPanel = !showPanel)}>
					{showPanel ? t('btnClosePanel') : t('btnOpenPanel')}
				</Button>
			</div>
		</div>

		{#if showPanel}
			<div in:fly={{ y: 20, duration: 300 }} out:fly={{ y: 20, duration: 200 }}>
				<Card class="p-6 mb-6">
				<div class="flex items-center gap-2 mb-6">
					<h3 class="text-lg font-bold text-deep">{t('adminAccess')}</h3>
				</div>
				<p class="text-muted text-sm mb-6">{t('adminAccessSubtitle')}</p>

				<div class="flex gap-2 mb-6 border-b border-line pb-4">
					{#each tabs as tab}
						<button
							onclick={() => (activeTab = tab.id)}
							class={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
								activeTab === tab.id
									? 'bg-green-700 text-white shadow-sm'
									: 'bg-white text-ink-700 border border-line hover:bg-green-50'
							}`}
						>
							{t(tab.key)}
						</button>
					{/each}
				</div>

				{#if activeTab === 'students'}
					<div class="space-y-6">
						<div>
							<h4 class="text-sm font-bold text-deep mb-3">{t('addStudentTitle')}</h4>
							<form onsubmit={addStudent} class="grid grid-cols-1 md:grid-cols-4 gap-3">
								<Input label={t('labelName')} name="name" required />
								<Input label={t('labelStudentClass')} name="class" required />
								<Input label={t('labelGuardian')} name="guardian" />
								<Input label={t('labelMobile')} name="phone" type="tel" />
								<div class="md:col-span-4 flex items-end gap-3">
									<Button type="submit" variant="primary" size="sm">
										{t('btnSaveStudent')}
									</Button>
								</div>
							</form>
						</div>
						<div class="overflow-x-auto border rounded-xl border-line">
							<table class="w-full text-left text-sm">
								<thead>
									<tr class="bg-green-50 text-green-800">
										<th class="p-3">{t('labelName')}</th>
										<th class="p-3">{t('labelStudentClass')}</th>
										<th class="p-3">{t('labelGuardian')}</th>
										<th class="p-3">{t('labelMobile')}</th>
									</tr>
								</thead>
								<tbody>
									{#each students as s, i (i)}
										<tr class="border-b border-line hover:bg-green-50/50 in:receive={{ key: `s-${i}` }} out:send">
											<td class="p-3">{s.name}</td>
											<td class="p-3">{s.class}</td>
											<td class="p-3">{s.guardian}</td>
											<td class="p-3">{s.phone}</td>
										</tr>
									{:else}
										<tr><td colSpan="4" class="p-4 text-center text-muted">{t('noData')}</td></tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				{:else if activeTab === 'attendance'}
					<div class="space-y-6">
						<div>
							<h4 class="text-sm font-bold text-deep mb-3">{t('dailyAttendance')}</h4>
							<form onsubmit={addAttendance} class="grid grid-cols-1 md:grid-cols-4 gap-3">
								<Input label={t('labelDate')} type="date" name="date" required />
								<Input label={t('labelStudentName')} name="name" required />
								<Input label={t('labelStudentClass')} name="class" />
								<div>
									<label for="status" class="block text-xs font-semibold text-ink-800 mb-1">{t('labelStatus')}</label>
									<select id="status" name="status" class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2 text-sm focus:ring-2 focus:ring-green-500">
										<option value="উপস্থিত">{t('statusPresent')}</option>
										<option value="অনুপস্থিত">{t('statusAbsent')}</option>
										<option value="ছুটি">{t('statusLeave')}</option>
									</select>
								</div>
								<div class="md:col-span-4 flex items-end gap-3">
									<Button type="submit" variant="primary" size="sm">
										{t('btnSaveAttendance')}
									</Button>
								</div>
							</form>
						</div>
						<div class="overflow-x-auto border rounded-xl border-line">
							<table class="w-full text-left text-sm">
								<thead>
									<tr class="bg-green-50 text-green-800">
										<th class="p-3">{t('labelDate')}</th>
										<th class="p-3">{t('labelStudentName')}</th>
										<th class="p-3">{t('labelStudentClass')}</th>
										<th class="p-3">{t('labelStatus')}</th>
									</tr>
								</thead>
								<tbody>
									{#each attendance as a, i (i)}
										<tr class="border-b border-line hover:bg-green-50/50 in:receive={{ key: `a-${i}` }} out:send">
											<td class="p-3">{formatDate(a.date)}</td>
											<td class="p-3">{a.name}</td>
											<td class="p-3">{a.class}</td>
											<td class="p-3"><Badge variant="green" size="sm">{a.status}</Badge></td>
										</tr>
									{:else}
										<tr><td colSpan="4" class="p-4 text-center text-muted">{t('noData')}</td></tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				{:else if activeTab === 'fees'}
					<div class="space-y-6">
						<div>
							<h4 class="text-sm font-bold text-deep mb-3">{t('feeCollection')}</h4>
							<form onsubmit={addFee} class="grid grid-cols-1 md:grid-cols-4 gap-3">
								<Input label={t('labelStudentName')} name="name" required />
								<Input label={t('labelMonth')} name="month" placeholder={t('placeholderMonth')} required />
								<Input label={t('labelAmount')} type="number" name="amount" required />
								<Input label={t('labelPaymentDate')} type="date" name="date" required />
								<div class="md:col-span-4 flex items-end gap-3">
									<Button type="submit" variant="primary" size="sm">
										{t('btnSaveFee')}
									</Button>
								</div>
							</form>
						</div>
						<div class="overflow-x-auto border rounded-xl border-line">
							<table class="w-full text-left text-sm">
								<thead>
									<tr class="bg-green-50 text-green-800">
										<th class="p-3">{t('labelStudentName')}</th>
										<th class="p-3">{t('labelMonth')}</th>
										<th class="p-3">{t('labelAmount')}</th>
										<th class="p-3">{t('labelPaymentDate')}</th>
									</tr>
								</thead>
								<tbody>
									{#each fees as f, i (i)}
										<tr class="border-b border-line hover:bg-green-50/50 in:receive={{ key: `f-${i}` }} out:send">
											<td class="p-3">{f.name}</td>
											<td class="p-3">{f.month}</td>
											<td class="p-3">₹{f.amount}</td>
											<td class="p-3">{formatDate(f.date)}</td>
										</tr>
									{:else}
										<tr><td colSpan="4" class="p-4 text-center text-muted">{t('noData')}</td></tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				{:else if activeTab === 'marks'}
					<div class="space-y-6">
						<div>
							<h4 class="text-sm font-bold text-deep mb-3">{t('examMarks')}</h4>
							<form onsubmit={addMark} class="grid grid-cols-1 md:grid-cols-5 gap-3">
								<Input label={t('labelStudentName')} name="name" required />
								<Input label={t('labelStudentClass')} name="class" />
								<Input label={t('labelSubject')} name="subject" required />
								<Input label={t('labelMarksObtained')} type="number" name="marks" required />
								<Input label={t('labelTotalMarks')} type="number" name="total" required />
								<div class="md:col-span-5 flex items-end gap-3">
									<Button type="submit" variant="primary" size="sm">
										{t('btnSaveMarks')}
									</Button>
								</div>
							</form>
						</div>
						<div class="overflow-x-auto border rounded-xl border-line">
							<table class="w-full text-left text-sm">
								<thead>
									<tr class="bg-green-50 text-green-800">
										<th class="p-3">{t('labelStudentName')}</th>
										<th class="p-3">{t('labelStudentClass')}</th>
										<th class="p-3">{t('labelSubject')}</th>
										<th class="p-3">{t('labelMarksObtained')}</th>
										<th class="p-3">{t('labelTotalMarks')}</th>
									</tr>
								</thead>
								<tbody>
									{#each marks as m, i (i)}
										<tr class="border-b border-line hover:bg-green-50/50 in:receive={{ key: `m-${i}` }} out:send">
											<td class="p-3">{m.name}</td>
											<td class="p-3">{m.class}</td>
											<td class="p-3">{m.subject}</td>
											<td class="p-3">{m.marks}</td>
											<td class="p-3">{m.total}</td>
										</tr>
									{:else}
										<tr><td colSpan="5" class="p-4 text-center text-muted">{t('noData')}</td></tr>
									{/each}
								</tbody>
							</table>
						</div>
					</div>
				{:else if activeTab === 'notices'}
					<div class="space-y-6">
						<div>
							<h4 class="text-sm font-bold text-deep mb-3">{t('publishNotice')}</h4>
							<form onsubmit={addNotice} class="space-y-3">
								<Input label={t('labelNoticeTitle')} name="title" required />
								<Input label={t('labelNoticeBody')} as="textarea" rows="3" name="body" required />
								<div class="flex gap-3">
									<Button type="submit" variant="primary" size="sm">
										{t('btnAddNotice')}
									</Button>
								</div>
							</form>
						</div>
						<div class="space-y-3">
							{#each notices as n, i (i)}
								<div in:receive={{ key: `n-${i}` }} out:send>
									<Card class="p-4 border-l-4 border-green-500">
										<h5 class="text-sm font-bold text-deep">{n.title}</h5>
										<p class="text-sm text-muted mt-1">{n.body}</p>
									</Card>
								</div>
							{:else}
								<p class="text-center text-muted py-4">{t('noNotices')}</p>
							{/each}
						</div>
					</div>
				{/if}

				<div class="mt-8 flex gap-3">
					<Button variant="light" size="sm" onclick={() => { event.stopPropagation(); }}>
						{t('btnBackup')}
					</Button>
					<Button variant="light" size="sm" onclick={() => { event.stopPropagation(); window.print() }}>
						{t('btnPrint')}
					</Button>
				</div>
			</Card>
			</div>
		{/if}
	</div>
</section>




