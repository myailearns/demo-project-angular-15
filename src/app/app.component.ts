import { Component, inject } from "@angular/core";

import { NotificationService } from "./core/services/notification.service";
import { AsyncPipe } from "@angular/common";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";

@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
    styleUrls: ["./app.component.scss"],
    standalone: true,
    imports: [RouterLink, RouterLinkActive, RouterOutlet, AsyncPipe]
})
export class AppComponent {
  private readonly notify = inject(NotificationService);

  readonly title = "Employee Directory";

  readonly notification$ = this.notify.message$;

  dismissNotification(): void {
    this.notify.clear();
  }
}
