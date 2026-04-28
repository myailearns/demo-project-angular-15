import { Component } from "@angular/core";

import { NotificationService } from "./core/services/notification.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"]
})
export class AppComponent {
  readonly title = "Employee Directory";

  readonly notification$ = this.notify.message$;

  // Constructor DI on purpose — `apply-inject-schematic` rewrites this.
  constructor(private readonly notify: NotificationService) {}

  dismissNotification(): void {
    this.notify.clear();
  }
}
