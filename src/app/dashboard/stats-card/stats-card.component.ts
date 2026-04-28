import {
  Component,
  EventEmitter,
  Output,
  input
} from "@angular/core";
import { SlicePipe } from "@angular/common";

export type StatsCardTone = "default" | "primary" | "warn" | "accent";

@Component({
    selector: "app-stats-card",
    templateUrl: "./stats-card.component.html",
    styleUrls: ["./stats-card.component.scss"],
    standalone: true,
    imports: [SlicePipe]
})
export class StatsCardComponent {
  // @Input() decorators are intentional — `apply-signal-input-schematic`
  // (Angular 18+) rewrites these to signal inputs.
  readonly label = input("");
  readonly value = input<number | string>(0);
  readonly icon = input("insights");
  readonly tone = input<StatsCardTone>("default");

  @Output() drilldown = new EventEmitter<void>();

  onDrilldown(): void {
    this.drilldown.emit();
  }
}
