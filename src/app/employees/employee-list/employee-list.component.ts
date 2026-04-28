import {
  AfterViewInit,
  Component,
  OnDestroy,
  OnInit,
  ViewChild
} from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Router } from "@angular/router";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";

import { EmployeeService } from "../../core/services/employee.service";
import { NotificationService } from "../../core/services/notification.service";
import { ConfirmDialogComponent } from "../../shared/confirm-dialog/confirm-dialog.component";
import { Employee } from "../../shared/models/employee.model";

@Component({
  selector: "app-employee-list",
  templateUrl: "./employee-list.component.html",
  styleUrls: ["./employee-list.component.scss"]
})
export class EmployeeListComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  readonly displayedColumns = [
    "name",
    "email",
    "department",
    "title",
    "status",
    "joinedOn",
    "actions"
  ];

  dataSource = new MatTableDataSource<Employee>([]);
  loading = true;

  // @ViewChild() is intentional — `apply-signal-queries-schematic`
  // (Angular 18+) rewrites this to `viewChild(MatPaginator)`.
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  private readonly destroyed$ = new Subject<void>();

  // Constructor DI on purpose — `apply-inject-schematic` rewrites this.
  constructor(
    private readonly employees: EmployeeService,
    private readonly notify: NotificationService,
    private readonly dialog: MatDialog,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.employees
      .list()
      .pipe(takeUntil(this.destroyed$))
      .subscribe((rows) => {
        this.dataSource.data = rows;
        this.loading = false;
      });
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  applyFilter(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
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
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: "Remove employee",
        message: `Are you sure you want to remove ${employee.firstName} ${employee.lastName}?`,
        confirmLabel: "Remove",
        cancelLabel: "Cancel"
      }
    });

    ref.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.employees.remove(employee.id).subscribe(() => {
        this.notify.success(
          `${employee.firstName} ${employee.lastName} removed`
        );
      });
    });
  }
}
