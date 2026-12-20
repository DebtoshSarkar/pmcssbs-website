export const ROLE_VALUES = {
	ADMIN: "admin",
	SUPER_ADMIN: "super-admin",
	VOLUNTEER: "volunteer"
};

export const ROLE_LABELS = {
	[ROLE_VALUES.ADMIN]: "Admin",
	[ROLE_VALUES.SUPER_ADMIN]: "Super Admin",
	[ROLE_VALUES.VOLUNTEER]: "Volunteer"
};

export const ROLE_OPTIONS = [
	{ value: ROLE_VALUES.ADMIN, label: ROLE_LABELS[ROLE_VALUES.ADMIN] },
	{ value: ROLE_VALUES.SUPER_ADMIN, label: ROLE_LABELS[ROLE_VALUES.SUPER_ADMIN] },
	{ value: ROLE_VALUES.VOLUNTEER, label: ROLE_LABELS[ROLE_VALUES.VOLUNTEER] }
];

const PERMISSIONS = {
	[ROLE_VALUES.SUPER_ADMIN]: new Set([
		"manage-users",
		"manage-applications",
		"submit-reports",
		"view-dashboard"
	]),
	[ROLE_VALUES.ADMIN]: new Set([
		"manage-users",
		"manage-applications",
		"submit-reports",
		"view-dashboard"
	]),
	[ROLE_VALUES.VOLUNTEER]: new Set(["submit-reports", "view-dashboard"])
};

export function normalizeRole(role) {
	return role === "staff" ? ROLE_VALUES.VOLUNTEER : role;
}

export function hasPermission(role, permission) {
	return PERMISSIONS[normalizeRole(role)]?.has(permission) ?? false;
}

export function getRoleLabel(role) {
	return ROLE_LABELS[normalizeRole(role)] ?? "Unknown";
}
