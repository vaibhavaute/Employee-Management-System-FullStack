
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-create-employee',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.css'
})
export class CreateEmployee {
  private employeeService = inject(EmployeeService);
  private router = inject(Router);

  newEmployee = {
    name: '',
    email: '',
    department: ''
  };

  message = '';
  isSaving = false;

  createEmployee(): void {
    if (this.isSaving) {
      return;
    }

    this.message = '';
    this.isSaving = true;

    this.employeeService.createEmployee(this.newEmployee).subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/employees']);
      },
      error: (error) => {
        console.error('Error creating employee:', error);
        this.isSaving = false;

        this.message = error.status === 401
          ? 'Please log in again.'
          : 'Unable to create employee. Please try again.';
      }
    });
  }
}
