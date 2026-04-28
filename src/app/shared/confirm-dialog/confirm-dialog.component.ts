import { Component, EventEmitter, Input, Output } from "@angular/core";

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

@Component({
    selector: "app-confirm-dialog",
    templateUrl: "./confirm-dialog.component.html",
    styleUrls: ["./confirm-dialog.component.scss"],
    standalone: true
})
export class ConfirmDialogComponent {
  @Input() data: ConfirmDialogData = {
    title: "Confirm action",
    message: "Are you sure?"
  };

  @Output() closed = new EventEmitter<boolean>();

  onCancel(): void {
    this.closed.emit(false);
  }

  onConfirm(): void {
    this.closed.emit(true);
  }
}
