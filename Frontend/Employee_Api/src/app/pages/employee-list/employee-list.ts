
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService, Employee } from '../../services/employee';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList implements OnInit {

  private employeeService = inject(EmployeeService);
  private cdr = inject(ChangeDetectorRef);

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
        console.log('Employees received from API:', data);

        this.employees = data;
        this.isLoading = false;

        this.cdr.detectChanges();

        this.message = data.length === 0
          ? 'No employees found.'
          : '';
      },

      error: (error) => {
        console.error('Error loading employees:', error);

        this.isLoading = false;
        this.employees = [];

        this.message = error.status === 401
          ? 'Please log in again.'
          : 'Unable to load employees.';
      }
    });
  }

  
deleteEmployee(id: number): void {
  const confirmed = confirm(
    'Are you sure you want to delete this employee?'
  );

  if (!confirmed) {
    return;
  }

  this.employeeService.deleteEmployee(id).subscribe({
    next: () => {
      this.employees = this.employees.filter(
        emp => emp.id !== id
      );

      this.cdr.detectChanges();
      alert('Employee deleted successfully.');
    },
    error: (error) => {
      console.error('Error deleting employee:', error);

      if (error.status === 401) {
        this.message = 'Please log in again.';
      } else {
        this.message = 'Unable to delete employee.';
      }

      this.cdr.detectChanges();
    }
  });
}

}
