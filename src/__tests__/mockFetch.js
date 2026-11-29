import { vi } from "vitest";

export const transactions = [
  { id: 1, date: "2024-01-01", description: "Coffee", category: "Food", amount: 5 },
  { id: 2, date: "2024-01-02", description: "Bus", category: "Transport", amount: 3 },
];

export function mockFetch() {
  global.fetch = vi.fn((url, options) => {
    if (options?.method === "POST") {
      const body = JSON.parse(options.body);
      return Promise.resolve({ ok: true, json: () => Promise.resolve({ id: 99, ...body }) });
    }
    return Promise.resolve({ ok: true, json: () => Promise.resolve(transactions) });
  });
}