import { describe, expect, test } from "bun:test";
import { captureAttribution, checkoutWithAttribution, mergeAttribution, revealCheckout } from "./attribution";
describe("Checkout e origem", () => {
  test("todos os parâmetros UTM e anúncio seguem para o checkout pedido", () => {
    const data = captureAttribution("?utm_source=meta&utm_medium=cpc&utm_campaign=aula&utm_content=anuncio%202&utm_term=biblia&utm_id=42&ad_id=99&email=private");
    const url = new URL(checkoutWithAttribution(data));
    expect(url.origin + url.pathname).toBe("https://checkout.escalepay.com/4682439");
    expect(url.searchParams.get("utm_content")).toBe("anuncio 2");
    expect(url.searchParams.get("utm_source")).toBe("meta");
    expect(url.searchParams.get("utm_campaign")).toBe("aula");
    expect(url.searchParams.get("utm_medium")).toBe("cpc");
    expect(url.searchParams.get("utm_term")).toBe("biblia");
    expect(url.searchParams.get("utm_id")).toBe("42");
    expect(url.searchParams.get("ad_id")).toBe("99");
    expect(url.searchParams.has("email")).toBe(false);
  });
  test("navegação sem parâmetros não apaga a origem e nova entrada atualiza os valores recebidos", () => {
    expect(mergeAttribution({ utm_source: "meta", utm_content: "A" }, captureAttribution(""))).toEqual({ utm_source: "meta", utm_content: "A" });
    expect(mergeAttribution({ utm_source: "meta", utm_content: "A" }, captureAttribution("?utm_source=google"))).toEqual({ utm_source: "google", utm_content: "A" });
  });
  test("botão aparece aos 1564 segundos como na referência e mantém-se disponível", () => {
    expect(revealCheckout(1563)).toBe(false);
    expect(revealCheckout(1564)).toBe(true);
    expect(revealCheckout(0, true)).toBe(true);
  });
});