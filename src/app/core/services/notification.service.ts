import { Injectable } from "@angular/core";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";

@Injectable({ providedIn: "root" })
export class NotificationService {
  // Constructor DI again — converted by `apply-inject-schematic`.
  constructor(private readonly snackBar: MatSnackBar) {}

  success(message: string): void {
    this.snackBar.open(message, "OK", {
      duration: 2500,
      panelClass: ["snackbar-success"]
    });
  }

  error(message: string): void {
    this.snackBar.open(message, "Dismiss", {
      duration: 4000,
      panelClass: ["snackbar-error"]
    });
  }

  info(message: string): void {
    this.snackBar.open(message, "Close", {
      duration: 3000
    });
  }
}
