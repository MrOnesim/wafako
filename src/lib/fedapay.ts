/**
 * Intégration Fedapay (REST) pour WA FÀ-KÒ.
 *
 * Les montants envoyés à Fedapay sont des entiers en FCFA (XOF).
 * Aucune clé secrète n'est journalisée dans ce module.
 */

export type FedapayCustomer = {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  country?: string;
};

export type CreateFedapayPaymentInput = {
  amountXof: number;
  description: string;
  customer: FedapayCustomer;
  callbackUrl: string;
  metadata?: Record<string, unknown>;
};

export type FedapayPayment = {
  transactionId: string;
  token: string;
  url: string;
};

export type FedapayTransaction = {
  id: string;
  status: string;
  amount: number | null;
  currency: string | null;
  description: string | null;
  /** Réponse brute Fedapay, utile pour les champs complémentaires. */
  raw: Record<string, unknown>;
};

type JsonRecord = Record<string, unknown>;

export function fedapayEnabled(): boolean {
  return Boolean(process.env.FEDAPAY_SECRET_KEY?.trim());
}

function apiBaseUrl(): string {
  const env = process.env.FEDAPAY_ENV?.trim().toLowerCase() || "sandbox";
  return env === "live" || env === "production" || env === "prod"
    ? "https://api.fedapay.com/v1"
    : "https://sandbox-api.fedapay.com/v1";
}

function secretKey(): string {
  const key = process.env.FEDAPAY_SECRET_KEY?.trim();
  if (!key) {
    throw new Error("Fedapay : FEDAPAY_SECRET_KEY est manquant. Configurez la clé secrète Fedapay.");
  }
  return key;
}

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as JsonRecord)
    : {};
}

function unwrapData(payload: unknown): JsonRecord {
  const root = asRecord(payload);
  const data = asRecord(root.data);
  return Object.keys(data).length > 0 ? data : root;
}

function nonEmptyString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function nullableNumber(value: unknown): number | null {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function apiErrorMessage(payload: unknown, status: number): string {
  const root = unwrapData(payload);
  const message =
    nonEmptyString(root.message) ??
    nonEmptyString(root.error) ??
    nonEmptyString(asRecord(root.errors).message);
  const suffix = message ? ` : ${message.slice(0, 300)}` : "";
  return `Fedapay a refusé la requête (${status})${suffix}.`;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const key = secretKey();
  const response = await fetch(`${apiBaseUrl()}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(apiErrorMessage(payload, response.status));
  }
  return payload as T;
}

export async function createFedapayPayment({
  amountXof,
  description,
  customer,
  callbackUrl,
  metadata,
}: CreateFedapayPaymentInput): Promise<FedapayPayment> {
  const amount = Math.round(amountXof);
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Fedapay : le montant doit être un nombre entier de FCFA supérieur à zéro.");
  }

  const firstname = nonEmptyString(customer.firstname);
  const lastname = nonEmptyString(customer.lastname);
  const email = nonEmptyString(customer.email);
  const phone = nonEmptyString(customer.phone);
  if (!firstname || !lastname || !email || !phone) {
    throw new Error("Fedapay : les informations du client sont incomplètes.");
  }
  if (!nonEmptyString(description) || !nonEmptyString(callbackUrl)) {
    throw new Error("Fedapay : la description et l'URL de retour sont requises.");
  }

  const created = unwrapData(
    await request<unknown>("/transactions", {
      method: "POST",
      body: JSON.stringify({
        description: description.trim(),
        amount,
        currency: { iso: "XOF" },
        callback_url: callbackUrl.trim(),
        custom_metadata: metadata ?? {},
        customer: {
          firstname,
          lastname,
          email,
          phone_number: {
            number: phone,
            country: nonEmptyString(customer.country) || "bj",
          },
        },
      }),
    }),
  );

  const transactionId = nonEmptyString(created.id) ?? String(created.id ?? "");
  if (!transactionId || transactionId === "undefined" || transactionId === "null") {
    throw new Error("Fedapay : la transaction n'a pas pu être créée (identifiant manquant).");
  }

  const tokenPayload = unwrapData(
    await request<unknown>(`/transactions/${encodeURIComponent(transactionId)}/token`, {
      method: "POST",
    }),
  );

  const tokenObject = asRecord(tokenPayload.token);
  const token = nonEmptyString(tokenPayload.token) ?? nonEmptyString(tokenObject.token) ?? "";
  const url = nonEmptyString(tokenPayload.url) ?? nonEmptyString(tokenObject.url) ?? "";
  if (!token || !url) {
    throw new Error("Fedapay : le lien de paiement n'a pas pu être généré.");
  }

  return { transactionId, token, url };
}

export async function getFedapayTransaction(id: string): Promise<FedapayTransaction> {
  const transactionId = nonEmptyString(id);
  if (!transactionId) {
    throw new Error("Fedapay : un identifiant de transaction est requis.");
  }

  const data = unwrapData(
    await request<unknown>(`/transactions/${encodeURIComponent(transactionId)}`),
  );
  const status = nonEmptyString(data.status)?.toLowerCase();
  if (!status) {
    throw new Error("Fedapay : statut de transaction introuvable.");
  }

  const currencyValue = data.currency;
  const currency = nonEmptyString(currencyValue) ?? nonEmptyString(asRecord(currencyValue).iso);

  return {
    id: nonEmptyString(data.id) ?? String(data.id ?? transactionId),
    status,
    amount: nullableNumber(data.amount),
    currency,
    description: nonEmptyString(data.description),
    raw: data,
  };
}
