export function clean(value: unknown, maxLength = 500) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export function cleanOptional(value: unknown, maxLength = 1000) {
  return clean(value, maxLength);
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isPhone(value: string) {
  return value.replace(/[^0-9+]/g, "").length >= 8;
}

export function positiveInt(value: unknown, fallback = 1) {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(99, Math.max(1, Math.round(parsed)));
}

export function isReceptionMode(value: unknown): value is "livraison" | "retrait" {
  return value === "livraison" || value === "retrait";
}
