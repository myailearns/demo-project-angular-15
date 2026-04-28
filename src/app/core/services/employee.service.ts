import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { delay, map } from "rxjs/operators";

import {
  Employee,
  EmployeeStatus,
  SEED_EMPLOYEES
} from "../../shared/models/employee.model";

@Injectable({ providedIn: "root" })
export class EmployeeService {
  private readonly _employees$ = new BehaviorSubject<Employee[]>([
    ...SEED_EMPLOYEES
  ]);

  readonly employees$: Observable<Employee[]> = this._employees$.asObservable();

  // Constructor DI is intentional — `apply-inject-schematic` (opt-in) will
  // rewrite this to `inject(HttpClient)` when migrating to Angular 14+.
  constructor(private readonly http: HttpClient) {}

  list(): Observable<Employee[]> {
    return this.employees$;
  }

  getById(id: string): Observable<Employee | undefined> {
    return this.employees$.pipe(map((rows) => rows.find((e) => e.id === id)));
  }

  /**
   * Demonstrates legacy `.toPromise()` usage that downstream RxJS upgrades
   * (RxJS 8) flag as deprecated in favour of `firstValueFrom` / `lastValueFrom`.
   */
  async preload(): Promise<Employee[]> {
    return of(this._employees$.value).pipe(delay(100)).toPromise() as Promise<
      Employee[]
    >;
  }

  create(input: Omit<Employee, "id">): Observable<Employee> {
    const employee: Employee = { ...input, id: this.nextId() };
    const next = [employee, ...this._employees$.value];
    this._employees$.next(next);
    return of(employee).pipe(delay(150));
  }

  update(id: string, patch: Partial<Employee>): Observable<Employee> {
    const next = this._employees$.value.map((e) =>
      e.id === id ? { ...e, ...patch, id } : e
    );
    this._employees$.next(next);
    const updated = next.find((e) => e.id === id);
    return of(updated as Employee).pipe(delay(150));
  }

  remove(id: string): Observable<void> {
    const next = this._employees$.value.filter((e) => e.id !== id);
    this._employees$.next(next);
    return of(void 0).pipe(delay(120));
  }

  countByStatus(status: EmployeeStatus): Observable<number> {
    return this.employees$.pipe(
      map((rows) => rows.filter((r) => r.status === status).length)
    );
  }

  private nextId(): string {
    const max = this._employees$.value
      .map((e) => Number(e.id.replace("e-", "")))
      .reduce((acc, n) => (n > acc ? n : acc), 1000);
    return `e-${max + 1}`;
  }
}
