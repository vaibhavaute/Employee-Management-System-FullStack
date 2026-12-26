
# Employee Management System – Full Stack

A full-stack Employee Management System developed using Angular, ASP.NET Core Web API, Entity Framework Core, and SQL Server.

This project allows users to securely log in and manage employee records through a responsive web application.

## Technologies Used

### Frontend
- Angular
- TypeScript
- HTML
- CSS

### Backend
- C#
- ASP.NET Core Web API
- Entity Framework Core
- JWT Authentication
- SQL Server

## Features

- User Registration and Login
- JWT Authentication
- Employee CRUD Operations
- Search Employees
- Pagination
- Role-Based Authorization
- RESTful Web API
- SQL Server Database Integration

## Project Structure

```text
Employee-Management-System-FullStack/
│
├── Backend/
│   └── EmployeeManagementAPI/
│
├── Frontend/
│   └── Employee_Api/
│
└── README.md
```

## How to Run the Project

### 1. Backend Setup

- Open the backend solution in Visual Studio.
- Configure your SQL Server connection string using .NET User Secrets.
- Configure JWT settings using .NET User Secrets.
- Apply database migrations if required.
- Run the ASP.NET Core Web API.

### 2. Frontend Setup

Open the frontend folder in VS Code:

```bash
cd Frontend/Employee_Api
npm install
ng serve
```

Open the application:

http://localhost:4200

## API Documentation

Swagger is used to test and explore the Web API endpoints.

## Author

**Vaibhav Aute**

- GitHub: https://github.com/vaibhavaute
- LinkedIn: https://www.linkedin.com/in/vaibhav-aute-ba22b13b7/
