import { describe, expect, it } from "vitest";
import { createTotpSecret, totp, verifyTotp } from "./auth.js";

describe("TOTP", () => {
	it("creates a base32 secret and verifies its current code", () => {
		const secret = createTotpSecret();
		const code = totp(secret);

		expect(secret).toMatch(/^[A-Z2-7]{32}$/);
		expect(code).toMatch(/^\d{6}$/);
		expect(verifyTotp(secret, code)).toBe(true);
	});
});
