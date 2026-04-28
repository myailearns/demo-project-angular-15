import { NgModule } from "@angular/core";


import { EmployeeDetailComponent } from "./employee-detail/employee-detail.component";
import { EmployeeFormComponent } from "./employee-form/employee-form.component";
import { EmployeeListComponent } from "./employee-list/employee-list.component";
import { EmployeesRoutingModule } from "./employees-routing.module";

@NgModule({
    imports: [EmployeesRoutingModule, EmployeeListComponent,
    EmployeeFormComponent,
    EmployeeDetailComponent]
})
export class EmployeesModule {}
