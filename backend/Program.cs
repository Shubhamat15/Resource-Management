
using EmployeeLeaveSystem.Middleware;
using finalproject.Application.Interfaces;
using finalproject.Application.Services;
using finalproject.Domain.Interfaces;
using finalproject.Domian.Interfaces;
using finalproject.Infrastructure.Database;
using finalproject.Infrastructure.Repositories;
using finalproject.Infrastructure.Repository;
using finalproject.Middleware;
using finalproject.Middleware.finalproject.Middleware;
using FinalProject.Infrastructure.Repositories;
using FInalProject1.Application.Services;
using FInalProject1.Infrastructure.Repositories;
using Microsoft.OpenApi.Models;

var builder = WebApplication.CreateBuilder(args);

// ✅ Register Application Services & Repositories
builder.Services.AddScoped<IBenchRepository, BenchRepository>();
builder.Services.AddScoped<IBenchService, BenchService>();

builder.Services.AddScoped<IEmployeeSkillService, EmployeeSkillService>();
builder.Services.AddScoped<IEmployeeSkillRepository, EmployeeSkillRepository>();

builder.Services.AddScoped<IAllocationRepository, AllocationRepository>();
builder.Services.AddScoped<IAllocationservice, AllocationService>();

builder.Services.AddScoped<IReportsRepository, ReportsRepository>();
builder.Services.AddScoped<IReportservice, ReportService>();

builder.Services.AddScoped<ISqlConnectionFactory, SqlConnectionFactory>();
builder.Services.AddScoped<ISkillRepository, SkillRepository>();
builder.Services.AddScoped<IEmployeeRepository, EmployeeRepository>();

builder.Services.AddScoped<IProjectRepository, ProjectRepository>();
builder.Services.AddScoped<IProjectService, ProjectService>();

builder.Services.AddScoped<ISkillService, SkillService>();
builder.Services.AddScoped<IEmployeeService, EmployeeService>();

// ✅ Missing Service Registration (Fix)
builder.Services.AddScoped<IProjectSkillsService, ProjectSkillsService>();
builder.Services.AddScoped<IProjectSkillsRepository, ProjectSkillsRepository>();

// ✅ Error Logger
builder.Services.AddSingleton<IErrorLogger, ErrorLogger>();

// ✅ Configure CORS for Frontend Integration
builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendPolicy", policy =>
    {
        policy.WithOrigins("http://127.0.0.1:5502") // Your frontend origin
              .AllowAnyMethod()                     // Allow GET, POST, PUT, DELETE
              .AllowAnyHeader();                    // Allow all headers
    });
});

// ✅ Add Controllers & Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo
    {
        Title = "Resource Management API",
        Version = "v1",
        Description = "API for managing employees, projects, skills, allocations, and bench prediction"
    });
});

var app = builder.Build();

// ✅ Configure Middleware Pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// ✅ Enable CORS BEFORE Authorization
app.UseCors("FrontendPolicy");

// ✅ Global Exception Handling Middleware
app.UseMiddleware<ExecptionHandling>();

app.UseAuthorization();

// ✅ Map Controllers
app.MapControllers();

app.Run();
