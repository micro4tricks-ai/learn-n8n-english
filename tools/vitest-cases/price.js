// the shop's prices
export const VAT = 0.15;
export function total(price, bags) { const sum = price * bags; return bags >= 10 ? sum * 0.9 : sum; }
export async function load(url, send = fetch) { const r = await send(url); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); }
export class Cart { #lines = []; add(l) { this.#lines.push(l); return this; } get size() { return this.#lines.length; } }
const secret = 5;
export { secret as five };
