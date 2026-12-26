using EmployeeManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagementAPI.Data
{
    public class AppDbContext : DbContext 
    {
        public AppDbContext(DbContextOptions<AppDbContext> Options) : base(Options) { }

        public DbSet<Employee> Employees { get; set; } = null!;

        public DbSet<User> Users { get; set; } = null!;
    }
}
