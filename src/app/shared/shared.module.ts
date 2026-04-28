import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatIconModule } from "@angular/material/icon";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatLegacyButtonModule } from "@angular/material/legacy-button";
import { MatLegacyCardModule } from "@angular/material/legacy-card";
import { MatLegacyDialogModule } from "@angular/material/legacy-dialog";
import { MatLegacyFormFieldModule } from "@angular/material/legacy-form-field";
import { MatLegacyInputModule } from "@angular/material/legacy-input";
import { MatLegacyPaginatorModule } from "@angular/material/legacy-paginator";
import { MatLegacyProgressSpinnerModule } from "@angular/material/legacy-progress-spinner";
import { MatLegacySelectModule } from "@angular/material/legacy-select";
import { MatLegacySnackBarModule } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableModule } from "@angular/material/legacy-table";
import { MatLegacyTooltipModule } from "@angular/material/legacy-tooltip";

import { ConfirmDialogComponent } from "./confirm-dialog/confirm-dialog.component";

const MATERIAL_MODULES = [
  MatIconModule,
  MatToolbarModule,
  MatLegacyButtonModule,
  MatLegacyCardModule,
  MatLegacyDialogModule,
  MatLegacyFormFieldModule,
  MatLegacyInputModule,
  MatLegacyPaginatorModule,
  MatLegacyProgressSpinnerModule,
  MatLegacySelectModule,
  MatLegacySnackBarModule,
  MatLegacyTableModule,
  MatLegacyTooltipModule
];

@NgModule({
  declarations: [ConfirmDialogComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ...MATERIAL_MODULES],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    ...MATERIAL_MODULES,
    ConfirmDialogComponent
  ]
})
export class SharedModule {}
