# Resource Management System

A full-stack **Resource Management System** designed to help IT organizations manage employees, skills, project allocations, bench resources, and utilization reports efficiently.

---

##  Project Overview

This system enables HR teams and PMOs to:

- Manage employees and their skills
- Create and manage projects with capacity limits
- Allocate employees to projects with strict business rules
- Track bench (unallocated) employees
- Generate utilization and skill availability reports

The solution follows **clean architecture principles**, uses **ADO.NET with stored procedures**, and provides a **jQuery-based frontend** for interaction.

---

##  Actors

### Admin (HR / PMO)
- Manage employees, skills, and projects
- Allocate employees to projects
- View reports and bench status

### System (Backend)
- Validates project capacity
- Prevents duplicate or overlapping allocations
- Calculates bench employees
- Generates analytical reports

---

##  Core Modules

### 1️ Employee Management
**Features**
- Add, edit, view employees
- Activate / Deactivate employees
- Manage employee skills

**Employee Fields**
- EmployeeID (PK, Identity)
- FullName
- Email (Unique)
- Phone
- Gender (M / F / O)
- DateOfJoining (Default: GETDATE)
- Designation
- ExperienceInYears
- IsActive (Default: 1)

---

### 2️ Skill Management
**Tables**
- Skills
- EmployeeSkill (Mapping Table)

**Highlights**
- Unique skill names
- Many-to-many mapping
- Cascading delete support

---

### 3️ Project Management
**Features**
- Create and update projects
- Set capacity and timelines
- Activate / Deactivate projects

**Project Fields**
- ProjectID (PK)
- ProjectName (Unique)
- ClientName
- Capacity
- StartDate / EndDate
- ProjectStatus

---

### 4️ Resource Allocation
**Business Rules**
- No duplicate employee-project allocation
- No overlapping project assignments
- Project capacity must not exceed limits
- Allocation dates must be valid

**Implementation**
- Stored Procedure based allocation
- Transaction handling (Commit / Rollback)
- Error codes returned via output parameters

---

### 5️ Bench Management
**Definition**
Employees who are active but not assigned to any project.

**Capabilities**
- List bench employees
- Bench percentage calculation
- Skill-wise bench availability

---

### 6️ Reports & Analytics
- Project Utilization Report
- Skill Availability Report
- Employee Allocation History
- Overlapping Allocation Detection

---

##  API Architecture

**Technology**
- ASP.NET Web API
- ADO.NET (SqlConnection, SqlCommand)
- Repository + Service pattern
- Dependency Injection
- Async/Await

**Controllers**
- EmployeeController
- SkillController
- ProjectController
- AllocationController
- ReportsController

---

##  Frontend

**Stack**
- HTML
- CSS
- JavaScript
- jQuery

**Features**
- AJAX-based CRUD operations
- Dynamic tables and dropdowns
- Client-side validation
- Success / error animations

**Pages**
- Employee Management
- Project Management
- Skill Management
- Allocation
- Reports Dashboard

---

##  Bonus Module added (Python)

**Flask Microservice**
- Bench Prediction API (Rule-based)
- Input: Skill + Experience
- Output: Bench probability

> Not AI-based. Uses logical rules only.

---

## 🛠️ Tech Stack

- **Backend:** ASP.NET Web API, ADO.NET
- **Database:** SQL Server (Stored Procedures)
- **Frontend:** HTML, CSS, JavaScript, jQuery
- **Bonus:** Python Flask

---

##  Key Highlights

- Strong SQL constraints & validations
- Transaction-safe allocations
- Clean separation of layers
- Scalable and enterprise-ready design
- Real-world HR / PMO use case

---

##  License

This project is developed for educational and internal enterprise use.

---
