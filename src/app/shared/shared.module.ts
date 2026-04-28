import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { ConfirmDialogComponent } from "./confirm-dialog/confirm-dialog.component";

@NgModule({
    imports: [CommonModule, FormsModule, ReactiveFormsModule, ConfirmDialogComponent],
    exports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        ConfirmDialogComponent
    ]
})
export class SharedModule {}
