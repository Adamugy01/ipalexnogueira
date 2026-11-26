export const ANGOLA_OFFER = { referencePrice: 9997, price: 4997, currency: "Kz" } as const;

export function formatKwanza(amount: number) {
  return `${new Intl.NumberFormat("pt-AO", { maximumFractionDigits: 0 }).format(amount).replace(/\s/g, ".")} Kz`;
}

export type RecoveryTrigger = "pause" | "exit" | "scroll" | "timer";
export function videoTapAction(paused: boolean, ended: boolean): "play" | "pause" {
  return paused || ended ? "play" : "pause";
}
export function shouldShowRecovery(trigger: RecoveryTrigger, started: boolean, ended: boolean) {
  return started && !ended && (trigger === "pause" || trigger === "exit");
}