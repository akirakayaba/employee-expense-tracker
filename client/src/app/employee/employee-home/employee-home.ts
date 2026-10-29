import { Component, OnInit, WritableSignal, signal } from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { Employee } from '@app/employee/employee';
import { EmployeeService } from '@app/employee/employee.service';
import { EmployeeDetails } from '@app/employee/employee-details/employee-details';
import { EMPLOYEE_DEFAULT } from '@app/constants';

@Component({
  selector: 'app-employee-home',
  imports: [MatCardModule, MatListModule, EmployeeDetails, MatIconModule, MatButtonModule],
  templateUrl: './employee-home.html',
  styleUrl: './employee-home.scss'
})
export class EmployeeHome implements OnInit {

  employees: WritableSignal<Employee[]> = signal<Employee[]>([]);
  employeeInDetail: WritableSignal<Employee> = signal<Employee>(EMPLOYEE_DEFAULT);
  isCreating: WritableSignal<boolean> = signal<boolean>(false);

  constructor(public employeeService: EmployeeService) {
  }

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.employeeService.getAll().subscribe({
      next: (payload: Employee[]) => {
        console.log(payload);
        this.employees.set(payload);
      },
      error: (e: Error) => console.error(e),
      complete: () => this.selectEmployee(EMPLOYEE_DEFAULT)
    });
  }

  /* employee functions */

  startCreate(): void {
    this.isCreating.set(true);
    this.employeeInDetail.set(EMPLOYEE_DEFAULT);
  }

  saveEmployee(employee: Employee) {
    if (this.isCreating()) {
      this.createEmployee(employee);
    } else {
      this.updateEmployee(employee);
    }
  }

  createEmployee(employee: Employee) {
    this.employeeService.create(employee).subscribe({
      next: (payload: Employee) => console.log(payload),
      error: (e: Error) => console.error(e),
      complete: () => this.refresh()
    });
  }

  updateEmployee(employee: Employee) {
    this.employeeService.update(employee).subscribe({
      next: (payload: Employee) => {
        console.log(payload);
        this.employeeInDetail.set(payload);
      },
      error: (e: Error) => console.error(e),
      complete: () => this.refresh()
    });
  }

  deleteEmployee(id: number) {
    this.employeeService.delete(id).subscribe({
      next: (payload: number) => console.log(`${payload} deleted`),
      error: (e: Error) => console.error(e),
      complete: () => this.refresh()
    });
  }

  selectEmployee(employee: Employee) {
    this.isCreating.set(false);
    this.employeeInDetail.set(employee);
  }

  hasEmployeeSelected(): boolean {
    return this.employeeInDetail().ID > 0;
  }
}
