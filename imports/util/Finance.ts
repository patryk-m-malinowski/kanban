export function pence2String(pence: number): string {
  return (pence < 0 ? "-£" : "£") + (Math.abs(pence) / 100).toFixed(2);
}