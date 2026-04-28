import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

export type NotificationLevel = "success" | "error" | "info";

export interface NotificationMessage {
  text: string;
  level: NotificationLevel;
}

@Injectable({ providedIn: "root" })
export class NotificationService {
  readonly message$ = new BehaviorSubject<NotificationMessage | null>(null);

  private timerId: ReturnType<typeof setTimeout> | null = null;

  success(message: string): void {
    this.show(message, "success", 2500);
  }

  error(message: string): void {
    this.show(message, "error", 4000);
  }

  info(message: string): void {
    this.show(message, "info", 3000);
  }

  clear(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.message$.next(null);
  }

  private show(
    text: string,
    level: NotificationLevel,
    durationMs: number
  ): void {
    this.message$.next({ text, level });
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
    this.timerId = setTimeout(() => {
      this.message$.next(null);
      this.timerId = null;
    }, durationMs);
  }
}
