import {
  Component,
  EventEmitter,
  Input,
  Output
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
  @Input() label = "";
  @Input() value: number | string = 0;
  @Input() icon = "insights";
  @Input() tone: StatsCardTone = "default";

  @Output() drilldown = new EventEmitter<void>();

  onDrilldown(): void {
    this.drilldown.emit();
  }
}
