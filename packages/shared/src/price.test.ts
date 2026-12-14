import { expect, test } from "bun:test";
import { formatPrice } from "./price";

test("formats cents as euros", () => {
    expect(formatPrice(1999).replace(/\s/g, "")).toBe("19,99€");
    expect(formatPrice(0).replace(/\s/g, "")).toBe("0,00€");
});