
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService,Employee } from '../../services/employee';


@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  private employeeService = inject(EmployeeService);

  employees: Employee[] = [];
  message = '';
  isLoading = false;

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.isLoading = true;
    this.message = '';

    this.employeeService.getEmployees().subscribe({
      next: (data: Employee[]) => {
        this.employees = data;
        this.isLoading = false;

        if (data.length === 0) {
          this.message = 'No employees found.';
        }
      },

      error: (error) => {
        this.isLoading = false;
        this.employees = [];

        if (error.status === 401) {
          this.message = 'Unauthorized. Please log in again.';
        } else if (error.status === 403) {
          this.message = 'You do not have permission to view employees.';
        } else {
          this.message = 'Unable to load employees. Please check the API connection.';
        }

        console.error('Error loading employees:', error);
      }
    });
  }
}
