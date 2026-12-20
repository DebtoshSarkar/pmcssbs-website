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

				<div class="mb-3">
					<label for="totpCode" class="block text-sm font-semibold text-ink-800 mb-1">TOTP Code</label>
					<input type="text" id="totpCode" name="totpCode" maxlength="6" required class="w-full rounded-xl border border-line bg-white text-ink px-3 py-2.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none" />
					<p class="text-xs text-muted mt-1">6-digit code from your authenticator app.</p>
				</div>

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
				<p>Enter your 6-digit TOTP code from your authenticator app. If TOTP is not set up for your account, leave the field empty.</p>
			</div>
		</Card>

		<p class="mt-6 text-center text-sm text-muted">
			<a href="/" class="text-green-700 hover:underline">Back to website</a>
		</p>
	</div>
</section>
