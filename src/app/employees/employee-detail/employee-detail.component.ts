import { Component, OnInit, inject } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { switchMap } from "rxjs/operators";

import { EmployeeService } from "../../core/services/employee.service";
import { Employee } from "../../shared/models/employee.model";
import { AsyncPipe } from "@angular/common";

@Component({
    selector: "app-employee-detail",
    templateUrl: "./employee-detail.component.html",
    styleUrls: ["./employee-detail.component.scss"],
    standalone: true,
    imports: [AsyncPipe]
})
export class EmployeeDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly employees = inject(EmployeeService);

  employee$!: Observable<Employee | undefined>;

  ngOnInit(): void {
    this.employee$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const id = params.get("id");
        return id ? this.employees.getById(id) : of(undefined);
      })
    );
  }

  back(): void {
    this.router.navigate(["/employees"]);
  }

  edit(id: string): void {
    this.router.navigate(["/employees", id, "edit"]);
  }
}
