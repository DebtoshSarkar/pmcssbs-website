import { describe, expect, it } from "vitest";
import { getRoleLabel, hasPermission, normalizeRole, ROLE_VALUES } from "./rbac.js";

describe("RBAC", () => {
	it("grants permissions by role", () => {
		expect(hasPermission(ROLE_VALUES.SUPER_ADMIN, "manage-users")).toBe(true);
		expect(hasPermission(ROLE_VALUES.ADMIN, "manage-users")).toBe(false);
		expect(hasPermission(ROLE_VALUES.ADMIN, "manage-applications")).toBe(true);
		expect(hasPermission(ROLE_VALUES.VOLUNTEER, "manage-applications")).toBe(false);
		expect(hasPermission(ROLE_VALUES.VOLUNTEER, "submit-reports")).toBe(true);
	});

	it("normalizes legacy staff users to volunteer", () => {
		expect(normalizeRole("staff")).toBe(ROLE_VALUES.VOLUNTEER);
		expect(getRoleLabel("staff")).toBe("Volunteer");
	});
});
