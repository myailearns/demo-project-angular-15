import { NgModule } from "@angular/core";

import { SharedModule } from "../shared/shared.module";
import { EmployeeDetailComponent } from "./employee-detail/employee-detail.component";
import { EmployeeFormComponent } from "./employee-form/employee-form.component";
import { EmployeeListComponent } from "./employee-list/employee-list.component";
import { EmployeesRoutingModule } from "./employees-routing.module";

@NgModule({
  declarations: [
    EmployeeListComponent,
    EmployeeFormComponent,
    EmployeeDetailComponent
  ],
  imports: [SharedModule, EmployeesRoutingModule]
})
export class EmployeesModule {}
