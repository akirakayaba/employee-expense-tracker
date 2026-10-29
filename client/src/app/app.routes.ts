import { Routes } from '@angular/router';
import { Home } from '../app/home/home'
import { EmployeeHome } from './employee/employee-home/employee-home';
import { ExpenseHome } from './expense/expense-home/expense-home';
import { ReportGenerator } from './report/report-generator/report-generator';

export const routes: Routes = [
  { path: '', component: Home, },
  { path: 'employees', component: EmployeeHome, },
  { path: 'expenses', component: ExpenseHome, },
   { path: 'generator', component: ReportGenerator },
];
