import { describe, expect, test } from "bun:test";
import { ANGOLA_OFFER, formatKwanza, shouldShowRecovery, videoTapAction, videoDisplayProgress } from "./vsl-offer";

describe("Oferta para Angola e recuperação", () => {
  test("a barra avança mais depressa no início e desacelera até ao fim real", () => {
    expect(videoDisplayProgress(0, 100)).toBe(0);
    expect(videoDisplayProgress(10, 100)).toBeCloseTo(35.7142857);
    expect(videoDisplayProgress(25, 100)).toBe(62.5);
    expect(videoDisplayProgress(50, 100)).toBeCloseTo(83.3333333);
    expect(videoDisplayProgress(75, 100)).toBe(93.75);
    expect(videoDisplayProgress(99, 100)).toBeLessThan(100);
    expect(videoDisplayProgress(100, 100)).toBe(100);
    expect(videoDisplayProgress(25, 100)).toBeGreaterThan(videoDisplayProgress(100, 100) - videoDisplayProgress(75, 100));
    expect(videoDisplayProgress(99, 100)).toBeGreaterThan(videoDisplayProgress(98, 100));
    expect(videoDisplayProgress(100, 100) - videoDisplayProgress(99, 100)).toBeGreaterThan(0.2);
  });
  test("barra limita valores inválidos e acompanha a posição retomada", () => {
    expect(videoDisplayProgress(-5, 100)).toBe(0);
    expect(videoDisplayProgress(120, 100)).toBe(100);
    expect(videoDisplayProgress(10, NaN)).toBe(0);
    expect(videoDisplayProgress(10, 0)).toBe(0);
    expect(videoDisplayProgress(50, 100)).toBeCloseTo(83.3333333);
  });
  test("tocar durante a reprodução pausa e permite mostrar a recuperação", () => {
    expect(videoTapAction(false, false)).toBe("pause");
    expect(shouldShowRecovery("pause", true, false)).toBe(true);
  });
  test("tocar numa aula pausada ou terminada inicia a reprodução", () => {
    expect(videoTapAction(true, false)).toBe("play");
    expect(videoTapAction(true, true)).toBe("play");
  });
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