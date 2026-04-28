export type EmployeeStatus = "active" | "on-leave" | "terminated";

export type EmployeeDepartment =
  | "Engineering"
  | "Product"
  | "Design"
  | "Sales"
  | "Operations"
  | "Finance";

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: EmployeeDepartment;
  title: string;
  status: EmployeeStatus;
  joinedOn: string; // ISO date string for simplicity
}

export const SEED_EMPLOYEES: Employee[] = [
  {
    id: "e-1001",
    firstName: "Aaron",
    lastName: "Patel",
    email: "aaron.patel@example.com",
    department: "Engineering",
    title: "Senior Frontend Engineer",
    status: "active",
    joinedOn: "2021-03-14"
  },
  {
    id: "e-1002",
    firstName: "Beatrice",
    lastName: "Nguyen",
    email: "beatrice.nguyen@example.com",
    department: "Product",
    title: "Product Manager",
    status: "active",
    joinedOn: "2020-08-02"
  },
  {
    id: "e-1003",
    firstName: "Carlos",
    lastName: "Mendes",
    email: "carlos.mendes@example.com",
    department: "Design",
    title: "Lead UX Designer",
    status: "on-leave",
    joinedOn: "2019-11-30"
  },
  {
    id: "e-1004",
    firstName: "Devika",
    lastName: "Rao",
    email: "devika.rao@example.com",
    department: "Engineering",
    title: "Backend Engineer",
    status: "active",
    joinedOn: "2022-06-18"
  },
  {
    id: "e-1005",
    firstName: "Eitan",
    lastName: "Goldberg",
    email: "eitan.goldberg@example.com",
    department: "Sales",
    title: "Account Executive",
    status: "active",
    joinedOn: "2023-01-09"
  },
  {
    id: "e-1006",
    firstName: "Fatima",
    lastName: "Hussain",
    email: "fatima.hussain@example.com",
    department: "Finance",
    title: "Financial Analyst",
    status: "on-leave",
    joinedOn: "2018-04-22"
  },
  {
    id: "e-1007",
    firstName: "Greta",
    lastName: "Olsen",
    email: "greta.olsen@example.com",
    department: "Operations",
    title: "Operations Lead",
    status: "active",
    joinedOn: "2017-09-12"
  }
];
