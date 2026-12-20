<script>
	import { locale, t, cart, getCartCount } from '#lib/stores/index.svelte.js';
	import { PRODUCTS } from '#lib/data/products.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import AppIcon from '#lib/components/ui/AppIcon.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { fly } from 'svelte/transition';

	let orderMsg = $state('');
	let orderMsgType = $state('info');
	let submitting = $state(false);
	let cartCount = $derived(getCartCount());

	function addToCart(item) {
		cart.push(item);
	}

	function removeFromCart(i) {
		cart.splice(i, 1);
	}

	async function submitOrder(e) {
		e.preventDefault();
		orderMsg = '';
		submitting = true;
		const form = e.currentTarget;
		const fd = new FormData(form);
		const payload = {
			type: 'order',
			name: fd.get('name'),
			phone: fd.get('phone'),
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
			orderMsg = 'Order request received. We will contact you to confirm availability and price.';
			orderMsgType = 'success';
			cart.length = 0;
			form.reset();
		} catch (err) {
			orderMsg = err.message || 'Something went wrong. Please try again.';
			orderMsgType = 'error';
		} finally {
			submitting = false;
		}
	}
</script>

<section id="shop" class="py-16 bg-white/50">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-12">
			<h2 class="text-2xl md:text-3xl font-bold text-deep mb-3">{t('shopTitle')}</h2>
			<p class="text-muted">{t('shopSubtitle')}</p>
		</div>

		<div class="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
			{#each PRODUCTS as product}
				<div in:fly={{ y: 20, duration: 300 }}>
					<Card class="group flex flex-col h-full hover:border-green-200 transition-all">
						<div class="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center text-3xl mb-4 group-hover:rotate-12 transition-transform">
							<AppIcon name={product.icon} size={30} class="text-green-700" />
						</div>
						<h3 class="text-lg font-bold text-deep mb-2">{product.title[locale.value] || product.title.bn}</h3>
						<p class="text-sm text-muted mb-4 flex-1">
							{product.description[locale.value] || product.description.bn}
						</p>
						<div class="flex items-center justify-between gap-2">
							<Badge variant="gold" size="sm">{t('contactUs')}</Badge>
							<Button variant="outline" size="sm" onclick={() => addToCart(product.title[locale.value] || product.title.bn)}>
								{t('btnAddToCart')}
							</Button>
						</div>
					</Card>
				</div>
			{/each}
		</div>

		<Card class="p-6 md:p-8 shadow-lg border border-line max-w-3xl mx-auto">
			<div class="flex items-center justify-between mb-6">
				<h3 class="text-lg font-bold text-deep">{t('cartTitle')}</h3>
				<Badge variant="green">{cartCount} {cartCount === 1 ? 'item' : 'items'}</Badge>
			</div>

			{#if cart.length === 0}
				<p class="text-center text-muted py-8">{t('cartEmpty')}</p>
			{:else}
				<div class="space-y-3 mb-6">
					{#each cart as item, i (i + '-' + item)}
						<div class="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-100">
							<span class="text-sm">{i + 1}. {item}</span>
							<button type="button" class="text-red-600 text-sm font-medium hover:underline" onclick={() => removeFromCart(i)}>Remove</button>
						</div>
					{/each}
				</div>

				<form onsubmit={submitOrder} class="space-y-4">
					<Input label={t('labelOrderName')} name="name" required />
					<Input label={t('labelOrderPhone')} type="tel" name="phone" required />
					<div class="space-y-1.5">
						<label for="order-details" class="block text-sm font-semibold text-ink-800">{t('labelOrderDetails')}</label>
						<textarea
							id="order-details"
							name="details"
							rows="3"
							required
							class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
						>{cart.join(', ')}</textarea>
					</div>
					<Button type="submit" variant="gold" class="w-full" disabled={submitting}>
						{submitting ? 'Submitting...' : 'Submit order request'}
					</Button>
				</form>
				<p class="mt-4 text-xs text-muted italic">We will confirm availability and price by phone before fulfilment. No online payment is collected on this site.</p>

				{#if orderMsg}
					<div class={`mt-4 p-3 rounded-lg text-sm ${orderMsgType === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>{orderMsg}</div>
				{/if}
			{/if}
		</Card>
	</div>
</section>
