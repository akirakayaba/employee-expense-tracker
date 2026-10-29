import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Employee } from './employee';

import { HttpApiService } from '../http-api.service';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService extends HttpApiService<Employee> {
  constructor(http: HttpClient) {
    super(http, 'employees');
  }
}
