import { Component, OnInit, input, output } from '@angular/core';

import { FormControl, ReactiveFormsModule, FormGroup, Validators } from '@angular/forms';

import { MatLabel, MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';

import { Expense } from '@app/expense/expense';
import { Employee } from '@app/employee/employee';
import { EXPENSE_DEFAULT } from '@app/constants';

@Component({
  selector: 'app-expense-details',
  imports: [ReactiveFormsModule, MatInputModule, MatButtonModule,
    MatSelectModule, MatOptionModule, MatDatepickerModule,
    MatLabel, MatFormField],
  templateUrl: './expense-details.html',
  styleUrl: './expense-details.scss',
})
export class ExpenseDetails implements OnInit {

  // Inputs
  expense = input<Expense>(EXPENSE_DEFAULT);
  employees = input<Employee[]>([]);

  // Outputs
  saved = output<Expense>();
  deleted = output<number>();
  closed = output<void>();

  // Forms
  expenseForm: FormGroup = new FormGroup({
    id: new FormControl(),
    employeeId: new FormControl('', Validators.compose([Validators.min(1)])),
    categoryId: new FormControl('', Validators.compose([Validators.required])),
    description: new FormControl('', Validators.compose([Validators.required])),
    date: new FormControl('', Validators.compose([Validators.required])),
    amount: new FormControl('', Validators.compose([Validators.min(1)]))
  });

 ngOnInit(): void {
    debugger;
    const expense = this.expense();

    // Convert "YYYY-MM-DD" string to a local Date object (no UTC shift)
    const localDate = expense.date ? this.parseLocalDate(expense.date) : null;

    this.expenseForm.setValue({
      id: this.expense().ID,
      employeeId: this.expense().employeeId,
      categoryId: this.expense().categoryId,
      description: this.expense().description,
      date: localDate,
      amount: this.expense().amount,
    });
  }
  // Helper: safely parse "YYYY-MM-DD" as a local Date obj
  private parseLocalDate(dateStr: string): Date {
    const [y, m, d] = dateStr.split('-').map(Number); //["2023", "04", "13"].map(Number) → [2023, 4, 13] // ["2023", "04", "13"].map(item => Number(item))
    return new Date(y, m - 1, d); // month is 0-indexed. In JS,0 = January and 1 = February so on
  }
}
