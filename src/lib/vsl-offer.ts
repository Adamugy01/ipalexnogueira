export const ANGOLA_OFFER = { referencePrice: 9997, price: 4997, currency: "Kz" } as const;

export function formatKwanza(amount: number) {
  return `${new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(amount).replace(/\s/g, ".")} Kz`;
}

export type RecoveryTrigger = "pause" | "exit" | "scroll" | "timer";
/** Visual easing only; playback speed and checkout timing remain unchanged. */
export function videoDisplayProgress(time: number, duration: number) {
  if (!Number.isFinite(time) || !Number.isFinite(duration) || duration <= 0) return 0;
  const ratio = Math.min(1, Math.max(0, time / duration));
  // Faster initial movement, with a non-zero slope even near the end.
  return (5 * ratio / (1 + 4 * ratio)) * 100;
}
export function videoTapAction(paused: boolean, ended: boolean): "play" | "pause" {
  return paused || ended ? "play" : "pause";
}
export function shouldShowRecovery(trigger: RecoveryTrigger, started: boolean, ended: boolean) {
  return started && !ended && (trigger === "pause" || trigger === "exit");
}