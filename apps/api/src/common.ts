import { randomUUID } from "crypto";

export function ok<T>(data: T) {
  return { data, meta: { requestId: randomUUID() } };
}

export function fail(code: string, message: string) {
  return { error: { code, message }, meta: { requestId: randomUUID() } };
}

export function money(paise: number) {
  return `₹${(paise / 100).toFixed(2)}`;
}
