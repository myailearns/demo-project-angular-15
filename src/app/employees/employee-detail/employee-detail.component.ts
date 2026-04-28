import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Observable, of } from "rxjs";
import { switchMap } from "rxjs/operators";

import { EmployeeService } from "../../core/services/employee.service";
import { Employee } from "../../shared/models/employee.model";

@Component({
  selector: "app-employee-detail",
  templateUrl: "./employee-detail.component.html",
  styleUrls: ["./employee-detail.component.scss"]
})
export class EmployeeDetailComponent implements OnInit {
  employee$!: Observable<Employee | undefined>;

  // Constructor DI on purpose — `apply-inject-schematic` rewrites this.
  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly employees: EmployeeService
  ) {}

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
