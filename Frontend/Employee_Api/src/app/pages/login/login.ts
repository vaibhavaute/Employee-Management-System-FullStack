import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  email = '';
  password = '';
  message = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.email = '';
    this.password = '';
    this.message = '';
  }

  login(): void {
    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response) => {
        this.authService.saveToken(response.token);
        this.email = '';
        this.password = '';
        this.message = 'Login successful!';

        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.message =
          error.status === 401
            ? 'Invalid email or password.'
            : 'Login failed. Please check the API connection.';
      }
    });
  }
}