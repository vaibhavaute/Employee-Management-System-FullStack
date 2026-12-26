
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth';
import { EmployeeService,Employee } from './services/employee';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  email = '';
  password = '';
  message = '';

  
newEmployee = {
  name: '',
  email: '',
  department: ''
};
 
  employees: Employee[] = [];
employeeMessage = '';

constructor(
  private authService: AuthService,
  private employeeService: EmployeeService
) {}



getEmployees() {
  if (!this.authService.getToken()) {
    this.employeeMessage = 'Please log in first.';
    this.employees = [];
    return;
  }

  this.employeeService.getEmployees().subscribe({
    next: (data) => {
      this.employees = data;
      this.employeeMessage = 'Employees loaded successfully.';
    },
    error: (error) => {
      this.employeeMessage =
        error.status === 401
          ? 'Session expired. Please log in again.'
          : 'Unable to load employees. Check the API.';
      console.error(error);
    }
  });
}


  login() {
    if (!this.email || !this.password) {
      this.message = 'Please enter email and password.';
      return;
    }

    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
     
next: (response) => {
  this.authService.saveToken(response.token);
  this.message = 'Login successful! Token saved.';
  console.log('Login successful');
},

      error: (error) => {
        this.message =
          error.status === 401
            ? 'Invalid email or password.'
            : 'Login failed. Please check the API connection.';
        console.error(error);
      }

      
    });

  }
  logout() {
  this.authService.logout();
  this.message = 'Logged out successfully.';
  this.employees = [];
  this.employeeMessage = '';
}


createEmployee() {
  this.employeeService.createEmployee(this.newEmployee).subscribe({
    next: () => {
      this.employeeMessage = 'Employee created successfully!';

      this.newEmployee = {
        name: '',
        email: '',
        department: ''
      };

      this.getEmployees();
    },
    error: (error) => {
      this.employeeMessage =
        error.status === 401
          ? 'Please log in again.'
          : 'Unable to create employee.';

      console.error(error);
    }
  });
}
}
