
import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  EmployeeService,
  Employee
} from '../../services/employee';

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './edit-employee.html',
  styleUrl: './edit-employee.css'
})
export class EditEmployee implements OnInit {

  private employeeService = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  employeeId = 0;

  employee: Employee = {
    id: 0,
    name: '',
    email: '',
    department: ''
  };

  message = '';
  isLoading = true;
  isSaving = false;

  ngOnInit(): void {

    this.employeeId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    if (!this.employeeId || this.employeeId < 1) {
      this.message = 'Invalid employee ID.';
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

    this.loadEmployee();
  }

  loadEmployee(): void {

    this.isLoading = true;
    this.message = '';

    this.employeeService.getEmployees().subscribe({

      next: (data: Employee[]) => {

        console.log('Employees from API:', data);
        console.log('Employee ID from URL:', this.employeeId);

        const foundEmployee = data.find(
          emp => Number(emp.id) === this.employeeId
        );

        console.log('Selected employee:', foundEmployee);

        if (foundEmployee) {
          this.employee = { ...foundEmployee };
          this.message = '';
        } else {
          this.message = 'Employee not found.';
        }

        this.isLoading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error('Error loading employees:', error);

        this.message = error.status === 401
          ? 'Please log in again.'
          : 'Unable to load employee details.';

        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  updateEmployee(): void {

    if (this.isSaving || !this.employeeId) {
      return;
    }

    this.message = '';
    this.isSaving = true;

    const updatedData = {
      name: this.employee.name,
      email: this.employee.email,
      department: this.employee.department
    };

    this.employeeService.updateEmployee(
      this.employeeId,
      updatedData
    ).subscribe({

      next: () => {

        this.isSaving = false;
        this.cdr.detectChanges();

        this.router.navigate(['/employees']);
      },

      error: (error) => {

        console.error('Error updating employee:', error);

        this.isSaving = false;

        this.message = error.status === 401
          ? 'Please log in again.'
          : 'Unable to update employee. Please try again.';

        this.cdr.detectChanges();
      }
    });
  }
}
