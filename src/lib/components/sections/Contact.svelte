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
			type: 'contact',
			name: fd.get('name'),
			phone: fd.get('phone'),
			email: fd.get('email'),
			subject: fd.get('subject'),
			message: fd.get('message')
		};
		try {
			const res = await fetch('/api/submit', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(payload)
			});
			const data = await res.json();
			if (!res.ok || !data.ok) throw new Error(data.error || 'Submission failed');
			msg = 'Thank you. Your message has been received. We will contact you soon.';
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

<section id="contact" class="py-16">
	<div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-10">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('contactTitle')}</h2>
			<p class="text-muted">Reach out for admissions, services, product enquiries, or general questions.</p>
		</div>

		<div class="grid md:grid-cols-2 gap-6">
			<Card class="p-8">
				<p class="text-lg font-bold text-deep mb-3">{t('orgName')}</p>
				<p class="text-muted mb-4">{t('contactAddress')}</p>
				<p class="text-muted mb-3">
					<span class="font-medium text-ink">Email:</span>
					<a href="mailto:pcmsbs694@gmail.com" class="text-green-700 hover:underline ml-1">pcmsbs694@gmail.com</a>
				</p>
				<p class="text-muted mb-4">
					<span class="font-medium text-ink">School contact:</span>
					<span class="ml-1">9734641758 / 7318609621 / 8918745028</span>
				</p>
				<div class="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100 text-sm text-amber-800">
					{t('contactVerify')}
				</div>
			</Card>

			<Card class="p-8">
				<h3 class="text-lg font-bold text-deep mb-4">Send a message</h3>
				<form onsubmit={handleSubmit} class="space-y-4">
					<Input label="Your name" name="name" required />
					<div class="grid grid-cols-2 gap-4">
						<Input label="Phone" name="phone" type="tel" />
						<Input label="Email" name="email" type="email" />
					</div>
					<Input label="Subject" name="subject" />
					<Input label="Message" name="message" as="textarea" rows="4" required />
					<Button type="submit" variant="primary" disabled={submitting}>
						{submitting ? 'Sending...' : 'Send message'}
					</Button>
					{#if msg}
						<p class={`text-sm ${msgType === 'success' ? 'text-green-700' : 'text-red-700'}`} role="status">{msg}</p>
					{/if}
				</form>
			</Card>
		</div>
	</div>
</section>
