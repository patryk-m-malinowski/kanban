export class Debounce {
  private timeoutId: any = null;
  public callback: Function | null = null;
  public delayMs: number = 500;

  constructor(callback: Function, delayMs: number | undefined) {
    if (delayMs !== undefined) {
      this.delayMs = delayMs;
    }
    this.callback = callback;
  }

  trigger() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
    this.timeoutId = setTimeout(() => {
      this.callback!();
    }, this.delayMs);
  }
}
