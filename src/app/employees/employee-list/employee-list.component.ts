import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";

import { EmployeeService } from "../../core/services/employee.service";
import { NotificationService } from "../../core/services/notification.service";
import { Employee } from "../../shared/models/employee.model";


@Component({
    selector: "app-employee-list",
    templateUrl: "./employee-list.component.html",
    styleUrls: ["./employee-list.component.scss"],
    standalone: true,
    imports: []
})
export class EmployeeListComponent
  implements OnInit, OnDestroy
{
  employeesList: Employee[] = [];
  filteredEmployees: Employee[] = [];
  searchValue = "";
  loading = true;

  private readonly destroyed$ = new Subject<void>();

  // Constructor DI on purpose — `apply-inject-schematic` rewrites this.
  constructor(
    private readonly employees: EmployeeService,
    private readonly notify: NotificationService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.employees
      .list()
      .pipe(takeUntil(this.destroyed$))
      .subscribe((rows) => {
        this.employeesList = rows;
        this.filterRows();
        this.loading = false;
      });
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  applyFilter(event: Event): void {
    this.searchValue = (event.target as HTMLInputElement).value;
    this.filterRows();
  }

  goToCreate(): void {
    this.router.navigate(["/employees/new"]);
  }

  goToDetail(id: string): void {
    this.router.navigate(["/employees", id]);
  }

  goToEdit(id: string, event: MouseEvent): void {
    event.stopPropagation();
    this.router.navigate(["/employees", id, "edit"]);
  }

  confirmDelete(employee: Employee, event: MouseEvent): void {
    event.stopPropagation();
    const confirmed = globalThis.confirm(
      `Are you sure you want to remove ${employee.firstName} ${employee.lastName}?`
    );
    if (!confirmed) {
      return;
    }

    this.employees.remove(employee.id).subscribe(() => {
      this.notify.success(
        `${employee.firstName} ${employee.lastName} removed`
      );
    });
  }

  private filterRows(): void {
    const query = this.searchValue.trim().toLowerCase();
    if (!query) {
      this.filteredEmployees = [...this.employeesList];
      return;
    }

    this.filteredEmployees = this.employeesList.filter((row) => {
      const haystack = [
        row.firstName,
        row.lastName,
        row.email,
        row.department,
        row.title,
        row.status,
        row.joinedOn
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }
}
