import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { combineLatest, Observable } from "rxjs";
import { map } from "rxjs/operators";

import { EmployeeService } from "../core/services/employee.service";
import {
  Employee,
  EmployeeDepartment
} from "../shared/models/employee.model";
import { StatsCardComponent } from "./stats-card/stats-card.component";
import { AsyncPipe } from "@angular/common";

interface DepartmentBreakdown {
  department: EmployeeDepartment;
  count: number;
}

interface DashboardViewModel {
  total: number;
  active: number;
  onLeave: number;
  recent: Employee[];
  byDepartment: DepartmentBreakdown[];
}

@Component({
    selector: "app-dashboard",
    templateUrl: "./dashboard.component.html",
    styleUrls: ["./dashboard.component.scss"],
    standalone: true,
    imports: [StatsCardComponent, AsyncPipe]
})
export class DashboardComponent implements OnInit {
  vm$!: Observable<DashboardViewModel>;

  // Constructor DI on purpose — `apply-inject-schematic` rewrites this.
  constructor(
    private readonly employees: EmployeeService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.vm$ = combineLatest([
      this.employees.list(),
      this.employees.countByStatus("active"),
      this.employees.countByStatus("on-leave")
    ]).pipe(
      map(([rows, active, onLeave]) => ({
        total: rows.length,
        active,
        onLeave,
        recent: [...rows]
          .sort(
            (a, b) =>
              new Date(b.joinedOn).getTime() - new Date(a.joinedOn).getTime()
          )
          .slice(0, 3),
        byDepartment: this.groupByDepartment(rows)
      }))
    );
  }

  goToEmployees(): void {
    this.router.navigate(["/employees"]);
  }

  private groupByDepartment(rows: Employee[]): DepartmentBreakdown[] {
    const map = new Map<EmployeeDepartment, number>();
    for (const row of rows) {
      map.set(row.department, (map.get(row.department) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .map(([department, count]) => ({ department, count }))
      .sort((a, b) => b.count - a.count);
  }
}
