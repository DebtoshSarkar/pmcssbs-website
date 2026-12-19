<script>
	import { locale, t } from '#lib/data/translations.js';
	import { cart, getCartCount } from '#lib/stores/index.svelte.js';
	import { PRODUCTS } from '#lib/data/products.js';
	import Card from '#lib/components/ui/Card.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { fly } from 'svelte/transition';

	let orderMsg = $state('');

	let cartCount = $derived(getCartCount());

	function addToCart(item) {
		cart.push(item);
		orderMsg = t('contactUs');
		setTimeout(() => (orderMsg = ''), 3000);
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
					<Card
						class="group flex flex-col h-full hover:border-green-200 transition-all"
					>
					<div class="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center text-3xl mb-4 group-hover:rotate-12 transition-transform">
						{product.emoji}
					</div>
					<h3 class="text-lg font-bold text-deep mb-2">{product.title[locale] || product.title.bn}</h3>
					<p class="text-sm text-muted mb-4 flex-1">
						{product.description[locale] || product.description.bn}
					</p>
					<div class="flex items-center justify-between">
						<Badge variant="gold" size="sm">{locale === 'bn' ? t('contactUs') : 'Contact for price'}</Badge>
						<Button variant="outline" size="sm" onclick={() => { event.stopPropagation(); addToCart(product.title[locale] || product.title.bn) }}>
							{t('btnAddToCart')}
						</Button>
					</div>
				</Card>
				</div>
			{/each}
		</div>

		<!-- Cart panel -->
		<Card class="p-6 md:p-8 shadow-lg border border-line">
			<div class="flex items-center justify-between mb-6">
				<h3 class="text-lg font-bold text-deep">{t('cartTitle')}</h3>
				<Badge variant="green">{cartCount} {cartCount === 1 ? 'item' : 'items'}</Badge>
			</div>

			{#if cart.length === 0}
				<p class="text-center text-muted py-8">{t('cartEmpty')}</p>
			{:else}
				<div class="space-y-3 mb-6">
					{#each cart as item, i}
						<div class="flex items-center justify-between p-3 rounded-lg bg-green-50 border border-green-100">
							<span class="text-sm">{i + 1}. {item}</span>
							<Button variant="danger" size="sm" onclick={() => { event.stopPropagation(); cart.splice(i, 1) }}>×</Button>
						</div>
					{/each}
				</div>

				<form onsubmit={() => { event.preventDefault(); }}>
					<Input label={t('labelOrderName')} name="name" required />
					<Input label={t('labelOrderPhone')} type="tel" name="phone" required />
					<Input
						label={t('labelOrderDetails')}
						as="textarea"
						rows="3"
						name="details"
						required
						value={cart.join(', ')}
					/>
					<div class="mt-4">
						<Button type="submit" variant="gold" class="w-full">
							{t('btnOrderEmail')}
						</Button>
					</div>
				</form>
				<p class="mt-4 text-xs text-muted italic">{t('orderDemoNote')}</p>

				{#if orderMsg}
					<div class="mt-4 p-3 rounded-lg bg-green-50 text-green-700 text-sm">{orderMsg}</div>
				{/if}
			{/if}
		</Card>
	</div>
</section>



