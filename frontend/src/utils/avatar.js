const AVATAR_COLORS = ["#0ea5e9", "#22c55e", "#f97316", "#ef4444", "#8b5cf6", "#14b8a6", "#facc15"];

const getInitials = (value) => {
	if (!value) return "U";
	const parts = value.trim().split(/\s+/).filter(Boolean);
	const first = parts[0]?.[0] || "";
	const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
	const initials = (first + last).toUpperCase();
	return initials || "U";
};

const getColor = (value) => {
	if (!value) return AVATAR_COLORS[0];
	let hash = 0;
	for (let i = 0; i < value.length; i += 1) {
		hash = (hash * 31 + value.charCodeAt(i)) % 2147483647;
	}
	return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

export const createAvatarDataUri = (name) => {
	const safeName = typeof name === "string" ? name.trim() : "";
	const initials = getInitials(safeName);
	const background = getColor(safeName || initials);
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="${initials}"><rect width="64" height="64" rx="32" fill="${background}"/><text x="50%" y="50%" dy=".35em" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="24" font-weight="700">${initials}</text></svg>`;
	return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
