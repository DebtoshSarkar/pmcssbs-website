<script>
	import { enhance } from "$app/forms";
	import Card from "#lib/components/ui/Card.svelte";
	import Input from "#lib/components/ui/Input.svelte";
	import Button from "#lib/components/ui/Button.svelte";

	let { form } = $props();
</script>

<svelte:head>
	<title>Staff Login | PCMSBS</title>
</svelte:head>

<section class="py-16">
	<div class="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center mb-10">
			<h1 class="text-2xl md:text-3xl font-bold text-deep mb-3">Staff / Admin Login</h1>
			<p class="text-muted">Sign in to manage applications, reports, and records.</p>
		</div>

		<Card class="p-6 md:p-8">
			<form method="POST" use:enhance class="space-y-4">
				<Input label="Email" name="email" type="email" required value={form?.email ?? ""} autocomplete="username" />
				<Input label="Password" name="password" type="password" required autocomplete="current-password" minlength={8} />

				{#if form?.totpEnabled}
					<div class="mb-3">
						<label for="totpCode" class="block text-sm font-semibold text-ink-800 mb-1">TOTP Code</label>
						<input type="text" id="totpCode" name="totpCode" maxlength="6" pattern={'[0-9]{6}'} required class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
						<p class="text-xs text-muted mt-1">6-digit code from your authenticator app.</p>
					</div>
					<div class="mb-3">
						<h4 class="text-sm font-medium text-deep mb-2">TOTP Setup</h4>
						<p class="text-muted mb-2">Use the secret key below with your authenticator app:</p>
						<div class="qr-code-container mb-3">
							<p class="text-xs text-muted mt-2">Enter this code manually:</p>
							<input type="text" id="totpSecret" value={form?.totpSecret ?? ''} readonly class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
						</div>
						<button 
							onclick={() => navigator.clipboard.writeText(form?.totpSecret ?? '')} 
							class="mt-2 text-sm text-green-700 hover:underline capitalize">Copy secret key</button>
					</div>
				{:else}
					<div class="mb-3">
						<label for="totpCode" class="block text-sm font-semibold text-ink-800 mb-1">TOTP Code</label>
						<input type="text" id="totpCode" name="totpCode" maxlength="6" pattern={'[0-9]{6}'} required class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
						<p class="text-xs text-muted mt-1">6-digit code from your authenticator app.</p>
					</div>
				{/if}

				{#if form?.error === "invalid"}
					<p class="text-sm text-red-700" role="alert">Invalid email or password.</p>
				{:else if form?.error === "missing"}
					<p class="text-sm text-red-700" role="alert">Please enter email and password.</p>
				{:else if form?.error === "totp_required"}
					<p class="text-sm text-red-700" role="alert">TOTP code required.</p>
				{:else if form?.error === "totp_invalid"}
					<p class="text-sm text-red-700" role="alert">Invalid TOTP code.</p>
				{/if}
				<Button type="submit" variant="primary" class="w-full">Sign in</Button>
			</form>

			<div class="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100 text-sm text-amber-800">
				<p class="font-semibold mb-1">First-time setup</p>
				<p>If no admin account exists yet, the first successful login creates the admin account using the email and password you enter. Use a strong password (8+ characters).</p>
				{#if form?.totpEnabled}
					<p>TOTP (two-factor authentication) is enabled for this account. You'll need to enter a 6-digit code from your authenticator app.</p>
					<p>If TOTP is not set up, use the secret key below to manually configure your authenticator app.</p>
				{/if}
			</div>
		</Card>

		<p class="mt-6 text-center text-sm text-muted">
			<a href="/" class="text-green-700 hover:underline">Back to website</a>
		</p>
	</div>
</section>