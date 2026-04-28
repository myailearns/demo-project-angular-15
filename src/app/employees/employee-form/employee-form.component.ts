import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { firstValueFrom } from "rxjs";

import { EmployeeService } from "../../core/services/employee.service";
import { NotificationService } from "../../core/services/notification.service";
import {
  Employee,
  EmployeeDepartment,
  EmployeeStatus
} from "../../shared/models/employee.model";


@Component({
    selector: "app-employee-form",
    templateUrl: "./employee-form.component.html",
    styleUrls: ["./employee-form.component.scss"],
    standalone: true,
    imports: [FormsModule, ReactiveFormsModule]
})
export class EmployeeFormComponent implements OnInit {
  readonly departments: EmployeeDepartment[] = [
    "Engineering",
    "Product",
    "Design",
    "Sales",
    "Operations",
    "Finance"
  ];
  readonly statuses: EmployeeStatus[] = ["active", "on-leave", "terminated"];

  form!: FormGroup;
  saving = false;
  editingId: string | null = null;

  // Constructor DI on purpose — `apply-inject-schematic` rewrites this.
  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly employees: EmployeeService,
    private readonly notify: NotificationService
  ) {}

  async ngOnInit(): Promise<void> {
    this.form = this.fb.group({
      firstName: ["", [Validators.required, Validators.minLength(2)]],
      lastName: ["", [Validators.required, Validators.minLength(2)]],
      email: ["", [Validators.required, Validators.email]],
      department: ["Engineering" as EmployeeDepartment, Validators.required],
      title: ["", [Validators.required, Validators.minLength(2)]],
      status: ["active" as EmployeeStatus, Validators.required],
      joinedOn: [new Date().toISOString().slice(0, 10), Validators.required]
    });

    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.editingId = id;
      const existing = await firstValueFrom(this.employees.getById(id));
      if (existing) {
        this.form.patchValue(existing);
      } else {
        this.notify.error(`Employee ${id} not found`);
        this.router.navigate(["/employees"]);
      }
    }
  }

  get isEdit(): boolean {
    return this.editingId !== null;
  }

  cancel(): void {
    this.router.navigate(["/employees"]);
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    const value = this.form.value as Omit<Employee, "id">;

    try {
      if (this.editingId) {
        await firstValueFrom(this.employees.update(this.editingId, value));
        this.notify.success("Employee updated");
      } else {
        await firstValueFrom(this.employees.create(value));
        this.notify.success("Employee created");
      }
      this.router.navigate(["/employees"]);
    } catch (err) {
      this.notify.error("Failed to save employee");
      console.error(err);
    } finally {
      this.saving = false;
    }
  }
}
