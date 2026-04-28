# Employee Directory (Angular 15)

A small CRUD demo application used as the **migration target** for the
[`ng-migrate`](../h) AI-assisted migration platform.

## Why this project exists

This app is intentionally written using **Angular 15 legacy patterns** so we
can demonstrate the `ng-migrate` tool migrating it forward to Angular 20.

It deliberately uses every pattern that the migration tool transforms:

| Legacy pattern                                         | Where                                                        | Migration target                                  |
| ------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------- |
| `NgModule`-based architecture                          | `AppModule`, `EmployeesModule`, `DashboardModule`, `SharedModule`, `CoreModule` | `apply-standalone-schematic` (opt-in)             |
| `*ngIf`, `*ngFor`, `*ngSwitch`                         | Lists, conditional UI, dashboard                             | `apply-control-flow-schematic` (Angular 17+)      |
| `@Input()` / `@Output()` decorators                    | `StatsCardComponent`, `ConfirmDialogComponent`               | `apply-signal-input-schematic` (Angular 18+)      |
| `@ViewChild()`                                         | `EmployeeListComponent` (paginator)                          | `apply-signal-queries-schematic` (Angular 18+)    |
| Constructor DI (`constructor(private svc: ...)`)       | All services & components                                    | `apply-inject-schematic` (opt-in)                 |
| `@angular/material` legacy modules                     | `SharedModule` (`MatLegacyXxxModule`)                        | `apply-material-mdc-schematic` (Angular 15+)      |
| `entryComponents`                                      | `SharedModule` (for `ConfirmDialogComponent`)                | AST `transformDeprecatedApis`                     |
| Old TypeScript (4.8.x)                                 | `package.json`                                               | Version-aware TS upgrade (`~5.6.0` for Angular 20) |
| Old RxJS (`~7.5.0`) with `.toPromise()`                | `EmployeeService`                                            | RxJS upgrade warning                              |

## Business case

A simple **employee directory** with these features:

- **Dashboard** with summary stats cards (total employees, active, on-leave)
- **Employee list** with Material table + paginator
- **Create / edit employee** form using reactive forms
- **Employee detail** view
- **Confirm dialog** before deleting an employee

Data is held in-memory inside `EmployeeService`, seeded with a few rows.
No backend needed — `ng serve` is enough.

## Local setup

```bash
npm install
npm start          # http://localhost:4200
npm run build      # production build
```

## Migration demo

From the project root, with the `ng-migrate` CLI built and linked:

```bash
# 1. See the current state
npx ng-migrate analyze --project-path .

# 2. Validate dependency compatibility against Angular 20
npx ng-migrate validate --project-path . --target-version 20

# 3. Build the staged plan
npx ng-migrate plan --project-path . --target-version 20

# 4. Preview the migration (no writes)
npx ng-migrate migrate --project-path . --target-version 20 --apply-schematics --dry-run

# 5. Apply the migration for real (creates a git restore point)
npx ng-migrate migrate --project-path . --target-version 20 --apply-schematics --no-dry-run

# 6. Re-install + verify build
npm install
npm run build
```

If anything regresses, roll back with the restore point id printed in step 5.
