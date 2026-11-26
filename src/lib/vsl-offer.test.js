import { describe, expect, test } from "bun:test";
import { ANGOLA_OFFER, formatKwanza, shouldShowRecovery } from "./vsl-offer";

describe("Oferta para Angola e recuperação", () => {
  test("preço é 4.997 Kz", () => {
    expect(ANGOLA_OFFER.price).toBe(4997);
    expect(formatKwanza(ANGOLA_OFFER.price)).toBe("4.997 Kz");
  });
  test("valor de referência é 9.997 Kz", () => {
    expect(ANGOLA_OFFER.referencePrice).toBe(9997);
    expect(formatKwanza(ANGOLA_OFFER.referencePrice)).toBe("9.997 Kz");
    expect(ANGOLA_OFFER.currency).toBe("Kz");
  });
  test("recuperação apenas ao pausar ou tentar sair de uma aula iniciada", () => {
    expect(shouldShowRecovery("pause", true, false)).toBe(true);
    expect(shouldShowRecovery("exit", true, false)).toBe(true);
    expect(shouldShowRecovery("scroll", true, false)).toBe(false);
    expect(shouldShowRecovery("timer", true, false)).toBe(false);
    expect(shouldShowRecovery("pause", false, false)).toBe(false);
    expect(shouldShowRecovery("pause", true, true)).toBe(false);
    expect(shouldShowRecovery("exit", true, true)).toBe(false);
  });
});