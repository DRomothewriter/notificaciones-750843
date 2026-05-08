// Helpers de validación de entradas. Sin deps externas.

export function isString(v: unknown): v is string {
	return typeof v === 'string' && v.trim().length > 0;
}

export function isEmail(v: unknown): v is string {
	return isString(v) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function isHttpUrl(v: unknown): v is string {
	if (!isString(v)) return false;
	try {
		const u = new URL(v);
		return u.protocol === 'http:' || u.protocol === 'https:';
	} catch {
		return false;
	}
}

export function isPlainObject(v: unknown): v is Record<string, unknown> {
	return typeof v === 'object' && v !== null && !Array.isArray(v);
}
