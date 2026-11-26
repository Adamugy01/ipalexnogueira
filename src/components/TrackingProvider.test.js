import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

test("o código enviado instala o pixel UTMify correto de forma assíncrona", () => {
  const source = readFileSync(new URL("./TrackingProvider.tsx", import.meta.url), "utf8");
  const loader = source.match(/const ORIGINAL_TRACKER = `([^`]+)`;/)?.[1];
  expect(typeof loader).toBe("string");
  const scripts = [];
  const window = {};
  const document = {
    createElement: () => ({ setAttribute() {} }),
    head: { appendChild: script => scripts.push(script) },
  };
  runInNewContext(loader ?? "", { window, document, atob, escape, decodeURIComponent });
  expect(window.pixelId).toBe("6ada9409d17e1f1d318e94c0");
  expect(scripts).toHaveLength(1);
  expect(scripts[0].src).toBe("https://cdn.utmify.com.br/scripts/pixel/pixel.js");
  expect(scripts[0].async).toBe(true);
  expect(scripts[0].defer).toBe(true);
});