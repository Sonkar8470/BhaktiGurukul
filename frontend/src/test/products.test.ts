import { describe, expect, it } from "vitest";
import { formatInr } from "@/lib/formatInr";
import { cartTotal, sampleProducts } from "@/lib/products";

describe("shop prices", () => {
  it("adds paise exactly, the same way the server does", () => {
    const line = (price: number, quantity: number) => ({ product: { ...sampleProducts[0], price }, quantity });
    expect(cartTotal([line(499.1, 3), line(100, 1)])).toBe(1597.3);
    expect(cartTotal([line(0.1, 1), line(0.2, 1)])).toBe(0.3);
  });

  it("shows paise only when there are some", () => {
    expect(formatInr("499.00")).toBe("₹499");
    expect(formatInr("1499.50")).toBe("₹1,499.50");
  });

  it("marks every sample, so none can be ordered", () => {
    expect(sampleProducts.every((p) => p.isSample)).toBe(true);
  });
});
