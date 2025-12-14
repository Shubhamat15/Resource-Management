create database Resource_Management

use Resource_Management


CREATE TABLE Employees (

    EmployeeID INT IDENTITY(1000,1) PRIMARY KEY,

    FullName NVARCHAR(200) NOT NULL,

    Email NVARCHAR(256) NOT NULL UNIQUE,

    Phone NVARCHAR(20) NULL,

    Gender CHAR(1) NOT NULL CONSTRAINT CK_Employees_Gender CHECK (Gender IN ('M','F','O')),

    DateOfJoining DATETIME NOT NULL DEFAULT GETDATE(),

    Designation NVARCHAR(100) NOT NULL,

    ExperienceInYears INT NOT NULL CONSTRAINT CK_Employees_ExperienceYears CHECK (ExperienceInYears >= 0),

    ExperienceInMonths INT NOT NULL DEFAULT 0 CONSTRAINT CK_Employees_ExperienceMonths CHECK (ExperienceInMonths >= 0 AND ExperienceInMonths < 12),

    IsActive BIT NOT NULL DEFAULT 1,
    
);





INSERT INTO Employees (FullName, Email, Phone, Gender, DateOfJoining, Designation, ExperienceInYears, ExperienceInMonths, IsActive)
VALUES
('Rahuraam R', 'rahuraam.r@example.com', '900000001', 'M', GETDATE(), 'Developer', 2, 5, 1),
('Theerthesh H S', 'theerthesh.hs@example.com', '900000002', 'M', GETDATE(), 'Developer', 1, 8, 1),
('Syed Hashim', 'syed.hashim@example.com', '900000003', 'M', GETDATE(), 'Developer', 3, 2, 1),
('Bhanu Tej B H', 'bhanu.tej@example.com', '900000004', 'M', GETDATE(), 'Developer', 0, 11, 1),
('Shubham Verma', 'shubham.verma@example.com', '900000005', 'M', GETDATE(), 'Developer', 4, 0, 1),
('Priyanka Aripirala', 'priyanka.aripirala@example.com', '900000006', 'F', GETDATE(), 'Developer', 2, 3, 1),
('Chinmay R Gejji', 'chinmay.gejji@example.com', '900000007', 'M', GETDATE(), 'Developer', 1, 6, 1),
('Muhammad Sijal', 'muhammad.sijal@example.com', '900000008', 'M', GETDATE(), 'Developer', 3, 9, 1),
('Sanjay M P', 'sanjay.mp@example.com', '900000009', 'M', GETDATE(), 'Developer', 2, 0, 1),
('Pradyumna Kulkarni', 'pradyumna.kulkarni@example.com', '900000010', 'M', GETDATE(), 'Developer', 0, 7, 1),
('Yash Soni', 'yash.soni@example.com', '900000011', 'M', GETDATE(), 'Developer', 1, 4, 1),
('Sangam H K', 'sangam.hk@example.com', '900000012', 'M', GETDATE(), 'Developer', 2, 10, 1),
('Sindhu Morum', 'sindhu.morum@example.com', '900000013', 'F', GETDATE(), 'Developer', 3, 1, 1),
('Bandarla Mounisha', 'mounisha.bandarla@example.com', '900000014', 'F', GETDATE(), 'Developer', 1, 9, 1),
('Rahul Sharma', 'rahul.sharma@example.com', '900000015', 'M', GETDATE(), 'Developer', 4, 2, 1),
('Hasnain Yamin Sayyed', 'hasnain.sayyed@example.com', '900000016', 'M', GETDATE(), 'Developer', 2, 6, 1),
('Siddharth Abhimanyu Raghuvanshi', 'siddharth.raghuvanshi@example.com', '900000017', 'M', GETDATE(), 'Developer', 3, 5, 1),
('Megha M Jawalagi', 'megha.jawalagi@example.com', '900000018', 'F', GETDATE(), 'Developer', 0, 8, 1),
('Mahesh Yetooru', 'mahesh.yetooru@example.com', '900000019', 'M', GETDATE(), 'Developer', 2, 11, 1);


Select * from Projects



CREATE TABLE Skills (

  SkillID INT IDENTITY(1,1) PRIMARY KEY,

  SkillName NVARCHAR(150) NOT NULL UNIQUE,

  Description NVARCHAR(500) NULL

);


INSERT INTO Skills (SkillName, Description)
VALUES
('Python', 'High-level programming language used for web development, data analysis, and automation'),
('Java', 'Object-oriented programming language widely used for enterprise applications'),
('C#', 'Programming language for .NET applications and Windows development'),
('JavaScript', 'Scripting language for web development and front-end frameworks'),
('HTML/CSS', 'Markup and styling languages for building web pages'),
('SQL', 'Structured Query Language for database management and queries'),
('Azure', 'Microsoft cloud platform for hosting applications and services'),
('AWS', 'Amazon Web Services cloud platform for scalable applications'),
('React', 'JavaScript library for building user interfaces'),
('Angular', 'Front-end framework for building dynamic web applications'),
('Node.js', 'JavaScript runtime for server-side development'),
('Docker', 'Containerization platform for deploying applications'),
('Kubernetes', 'Container orchestration platform for managing deployments'),
('Git', 'Version control system for source code management'),
('DevOps', 'Practices for continuous integration and deployment'),
('Machine Learning', 'Algorithms and models for predictive analytics'),
('Data Analysis', 'Techniques for analyzing and visualizing data'),
('Cybersecurity', 'Practices for securing systems and networks'),
('Testing', 'Manual and automated testing for software quality'),
('Flask', 'Python microframework for web applications'),
('ADO.NET', 'Data access technology for .NET applications to interact with databases'),
('Generative AI', 'AI techniques for creating text, images, and other content using models like GPT'),
('PowerApps', 'Microsoft platform for building low-code business applications');



 
CREATE TABLE EmployeeSkills (

  EmployeeID INT NOT NULL,

  SkillID INT NOT NULL,

  PRIMARY KEY (EmployeeID, SkillID),

  CONSTRAINT FK_EmpSkills_Employee FOREIGN KEY (EmployeeID) REFERENCES Employees(EmployeeID) ON DELETE CASCADE,

  CONSTRAINT FK_EmpSkills_Skill FOREIGN KEY (SkillID) REFERENCES Skills(SkillID) ON DELETE CASCADE

);



INSERT INTO EmployeeSkills (EmployeeID, SkillID)
VALUES
-- Rahuraam R (EmployeeID 1)
(1, 1),  -- Python
(1, 21), -- ADO.NET
(1, 22), -- Generative AI

-- Theerthesh H S (EmployeeID 2)
(2, 1),  -- Python
(2, 7),  -- Azure
(2, 21), -- ADO.NET

-- Syed Hashim (EmployeeID 3)
(3, 2),  -- Java
(3, 6),  -- SQL
(3, 15), -- DevOps

-- Bhanu Tej B H (EmployeeID 4)
(4, 1),  -- Python
(4, 20), -- Flask
(4, 22), -- Generative AI

-- Shubham Verma (EmployeeID 5)
(5, 3),  -- C#
(5, 21), -- ADO.NET
(5, 23), -- PowerApps

-- Priyanka Aripirala (EmployeeID 6)
(6, 4),  -- JavaScript
(6, 9),  -- React
(6, 23), -- PowerApps

-- Chinmay R Gejji (EmployeeID 7)
(7, 1),  -- Python
(7, 16), -- Machine Learning
(7, 22), -- Generative AI

-- Muhammad Sijal (EmployeeID 8)
(8, 2),  -- Java
(8, 14), -- Git
(8, 15), -- DevOps

-- Sanjay M P (EmployeeID 9)
(9, 1),  -- Python
(9, 6),  -- SQL
(9, 7),  -- Azure

-- Pradyumna Kulkarni (EmployeeID 10)
(10, 4), -- JavaScript
(10, 10),-- Angular
(10, 9), -- React

-- Yash Soni (EmployeeID 11)
(11, 1), -- Python
(11, 16),-- Machine Learning
(11, 17),-- Data Analysis

-- Sangam H K (EmployeeID 12)
(12, 2), -- Java
(12, 6), -- SQL
(12, 21),-- ADO.NET

-- Sindhu Morum (EmployeeID 13)
(13, 1), -- Python
(13, 20),-- Flask
(13, 22),-- Generative AI

-- Bandarla Mounisha (EmployeeID 14)
(14, 4), -- JavaScript
(14, 9), -- React
(14, 10),-- Angular

-- Rahul Sharma (EmployeeID 15)
(15, 3), -- C#
(15, 21),-- ADO.NET
(15, 23),-- PowerApps

-- Hasnain Yamin Sayyed (EmployeeID 16)
(16, 1), -- Python
(16, 16),-- Machine Learning
(16, 22),-- Generative AI

-- Siddharth Abhimanyu Raghuvanshi (EmployeeID 17)
(17, 2), -- Java
(17, 6), -- SQL
(17, 15),-- DevOps

-- Megha M Jawalagi (EmployeeID 18)
(18, 1), -- Python
(18, 20),-- Flask
(18, 22),-- Generative AI

-- Mahesh Yetooru (EmployeeID 19)
(19, 4), -- JavaScript
(19, 9), -- React
(19, 23);-- PowerApps

 
CREATE TABLE Projects (

  ProjectID INT IDENTITY(1,1) PRIMARY KEY,

  ProjectName NVARCHAR(200) NOT NULL UNIQUE,

  ClientName NVARCHAR(200) NULL,

  Capacity INT NOT NULL CONSTRAINT CK_Projects_Capacity CHECK (Capacity > 0),

  StartDate DATE NOT NULL,

  EndDate DATE NOT NULL,

  ProjectStatus NVARCHAR(20) NOT NULL DEFAULT 'Active',

  CONSTRAINT CK_Projects_Dates CHECK (StartDate < EndDate)

);

select * from projects

INSERT INTO Projects (ProjectName, ClientName, Capacity, StartDate, EndDate, ProjectStatus)
VALUES
('CRM System', 'ABC Corp', 5, '2025-12-01', '2026-03-01', 'Active'),
('E-Commerce Platform', 'XYZ Retail', 8, '2025-11-15', '2026-02-28', 'InActive'),
('HR Management Portal', 'Tech Solutions', 4, '2025-12-10', '2026-04-15', 'Active'),
('Banking App Upgrade', 'FinBank Ltd', 6, '2025-11-20', '2026-03-30', 'Active'),
('Healthcare Analytics', 'MediCare Inc', 7, '2025-12-05', '2026-05-01', 'Active'),
('AI Chatbot Development', 'SmartAssist', 3, '2025-11-25', '2026-02-15', 'Active'),
('Cloud Migration', 'GlobalTech', 10, '2025-12-01', '2026-06-01', 'Active'),
('Inventory Management System', 'RetailPro', 5, '2025-11-18', '2026-03-10', 'Active'),
('PowerApps Workflow Automation', 'BizSolutions', 4, '2025-12-12', '2026-04-20', 'Active'),
('Generative AI Content Tool', 'InnovateAI', 6, '2025-11-28', '2026-05-15', 'Active');

 
CREATE TABLE Allocations (

  AllocationID INT IDENTITY(1,1) PRIMARY KEY,

  EmployeeID INT NOT NULL,

  ProjectID INT NOT NULL,

  AllocationStartDate DATE NOT NULL,

  AllocationEndDate DATE NULL, -- NULL means ongoing

  AllocationPercentage DECIMAL(5,2) NOT NULL DEFAULT 100.00,

  CreatedAt DATETIME NOT NULL DEFAULT GETDATE(),

  CONSTRAINT FK_Allocations_Employee FOREIGN KEY (EmployeeID) REFERENCES Employees(EmployeeID),

  CONSTRAINT FK_Allocations_Project FOREIGN KEY (ProjectID) REFERENCES Projects(ProjectID)

);
 
 
INSERT INTO Allocations (EmployeeID, ProjectID, AllocationStartDate, AllocationEndDate, AllocationPercentage)
VALUES
(1, 1, '2025-12-01', '2026-02-15', 100.00),
(2, 1, '2025-12-01', '2026-02-15', 100.00),
(3, 1, '2025-12-01', '2026-02-15', 100.00),
(4, 2, '2025-11-20', '2026-02-28', 100.00),
(5, 2, '2025-11-20', '2026-02-28', 100.00),
(6, 3, '2025-12-10', '2026-03-30', 100.00),
(7, 3, '2025-12-10', '2026-03-30', 100.00),
(8, 4, '2025-11-25', '2026-02-15', 100.00),
(9, 4, '2025-11-25', '2026-02-15', 100.00),
(10, 5, '2025-12-05', '2026-04-01', 100.00),
(11, 5, '2025-12-05', '2026-04-01', 100.00),
(12, 6, '2025-11-28', '2026-03-10', 100.00),
(13, 6, '2025-11-28', '2026-03-10', 100.00),
(14, 7, '2025-12-01', '2026-05-01', 100.00),
(15, 7, '2025-12-01', '2026-05-01', 100.00),
(16, 8, '2025-11-18', '2026-03-15', 100.00),
(17, 8, '2025-11-18', '2026-03-15', 100.00),
(18, 9, '2025-12-12', '2026-04-20', 100.00),
(19, 10, '2025-11-28', '2026-05-15', 100.00);

    
 Select * from Employees
 Select * from Skills
 Select * from EmployeeSkills
 Select * from Projects
 Select * from Allocations


   ------------------------------------------------------------------------------------------------- 
   
--Add index on Employees.Designation
 
CREATE INDEX IX_Employees_Designation
ON Employees (Designation);
 
--Add CHECK constraint for allowed ProjectStatus
ALTER TABLE Projects
ADD CONSTRAINT CK_Projects_Status
CHECK (ProjectStatus IN ('Active', 'Inactive'));
 
 
-- Index for faster filtering in reports
CREATE INDEX IX_Projects_ProjectStatus
ON Projects(ProjectStatus);
 
 
ALTER TABLE Allocations
ADD CONSTRAINT CK_Allocations_Dates
CHECK (AllocationEndDate IS NULL OR AllocationEndDate > AllocationStartDate);
GO
 
 
-----------
CREATE TABLE Holidays (
    HolidayDate DATE PRIMARY KEY,
    Description NVARCHAR(200) NOT NULL
);
 
 
INSERT INTO Holidays (HolidayDate, Description)
VALUES
('2025-12-25', 'Christmas Day'),
('2025-01-01', 'New Year Holiday'),
('2025-08-15', 'Independence Day'),
('2025-10-02', 'Gandhi Jayanti');

---------------------------------------------------

DROP PROCEDURE IF EXISTS sp_CreateEmployee;
GO
---------------------------------------

       -- Create

----------------------------------------
 
CREATE OR ALTER PROCEDURE sp_CreateEmployee

    @FullName NVARCHAR(200),

    @Email NVARCHAR(256),

    @Phone NVARCHAR(20) = NULL,

    @Gender CHAR(1),

    @DateOfJoining DATETIME = NULL,

    @Designation NVARCHAR(100),

    @ExperienceInYears INT,

    @ExperienceInMonths INT = 0,

    @IsActive BIT = 1,
 
    @ResultCode INT OUTPUT,          

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN
 
    BEGIN TRY
 
        BEGIN TRANSACTION CreateEmployeeTransaction;
 
        IF @DateOfJoining IS NULL

            SET @DateOfJoining = GETDATE();
 
        IF EXISTS (SELECT 1 FROM Employees WHERE Email = @Email)

        BEGIN

            SET @ResultCode = 4;  -- changed to official

            SET @ResultMessage = 'Email already exists.';

            ROLLBACK TRANSACTION CreateEmployeeTransaction;

            RETURN;

        END
 
        IF @Gender NOT IN ('M','F','O')

        BEGIN

            SET @ResultCode = 4;  -- changed to official

            SET @ResultMessage = 'Invalid Gender. Allowed values: M, F, O.';

            ROLLBACK TRANSACTION CreateEmployeeTransaction;

            RETURN;

        END
 
        IF @ExperienceInMonths < 0 OR @ExperienceInMonths >= 12

        BEGIN

            SET @ResultCode = 4;  -- changed to official

            SET @ResultMessage = 'ExperienceInMonths must be between 0 and 11.';

            ROLLBACK TRANSACTION CreateEmployeeTransaction;

            RETURN;

        END
 
        INSERT INTO Employees

        (

            FullName, Email, Phone, Gender, DateOfJoining,

            Designation, ExperienceInYears, ExperienceInMonths, IsActive

        )

        VALUES

        (

            @FullName, @Email, @Phone, @Gender, @DateOfJoining,

            @Designation, @ExperienceInYears, @ExperienceInMonths, @IsActive

        );
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Employee created successfully.';
 
        COMMIT TRANSACTION CreateEmployeeTransaction;
 
    END TRY

    BEGIN CATCH
 
        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION CreateEmployeeTransaction;
 
        SET @ResultCode = 4;  -- official error code

        SET @ResultMessage = CONCAT('Creation failed: ', ERROR_MESSAGE());
 
    END CATCH
 
END;

GO



------------------------------

 
---------------------------------------------

             -- Update

----------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_UpdateEmployee

    @EmployeeID INT,

    @FullName NVARCHAR(200) = NULL,

    @Email NVARCHAR(256) = NULL,

    @Phone NVARCHAR(20) = NULL,

    @Gender CHAR(1) = NULL,

    @DateOfJoining DATETIME = NULL,

    @Designation NVARCHAR(100) = NULL,

    @ExperienceInYears INT = NULL,

    @ExperienceInMonths INT = NULL,

    @IsActive BIT = NULL,
 
    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION UpdateEmployeeTransaction;
 
        IF NOT EXISTS (SELECT 1 FROM Employees WHERE EmployeeID = @EmployeeID)

        BEGIN

            SET @ResultCode = 4; 

            SET @ResultMessage = 'Employee not found.';

            ROLLBACK TRANSACTION UpdateEmployeeTransaction;

            RETURN;

        END
 
        IF @Email IS NOT NULL AND EXISTS (

            SELECT 1 FROM Employees 

            WHERE Email = @Email AND EmployeeID <> @EmployeeID AND IsActive = 1

        )

        BEGIN

            SET @ResultCode = 4;  

            SET @ResultMessage = 'Email already exists for another active employee.';

            ROLLBACK TRANSACTION UpdateEmployeeTransaction;

            RETURN;

        END
 
        IF @Gender IS NOT NULL AND @Gender NOT IN ('M','F','O')

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Invalid Gender. Allowed values: M, F, O.';

            ROLLBACK TRANSACTION UpdateEmployeeTransaction;

            RETURN;

        END
 
        IF @ExperienceInMonths IS NOT NULL AND (@ExperienceInMonths < 0 OR @ExperienceInMonths >= 12)

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'ExperienceInMonths must be between 0 and 11.';

            ROLLBACK TRANSACTION UpdateEmployeeTransaction;

            RETURN;

        END
 
        UPDATE Employees

        SET 

            FullName = COALESCE(@FullName, FullName),

            Email = COALESCE(@Email, Email),

            Phone = COALESCE(@Phone, Phone),

            Gender = COALESCE(@Gender, Gender),

            DateOfJoining = COALESCE(@DateOfJoining, DateOfJoining),

            Designation = COALESCE(@Designation, Designation),

            ExperienceInYears = COALESCE(@ExperienceInYears, ExperienceInYears),

            ExperienceInMonths = COALESCE(@ExperienceInMonths, ExperienceInMonths),

            IsActive = COALESCE(@IsActive, IsActive)

        WHERE EmployeeID = @EmployeeID;
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Employee updated successfully.';
 
        COMMIT TRANSACTION UpdateEmployeeTransaction;
 
    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION UpdateEmployeeTransaction;
 
        SET @ResultCode = 4;

        SET @ResultMessage = CONCAT('Update failed: ', ERROR_MESSAGE());

    END CATCH

END;

GO
 
--------------------------------------------

              -- Delete

--------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_DeleteEmployee

    @EmployeeID INT,

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION DeleteEmployeeTransaction;
 
        IF NOT EXISTS (SELECT 1 FROM Employees WHERE EmployeeID = @EmployeeID AND IsActive = 1)

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Employee not found or already deleted.';

            ROLLBACK TRANSACTION DeleteEmployeeTransaction;

            RETURN;

        END
 
        UPDATE Employees

        SET IsActive = 0

        WHERE EmployeeID = @EmployeeID;
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Employee deleted successfully (soft delete).';
 
        COMMIT TRANSACTION DeleteEmployeeTransaction;
 
    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION DeleteEmployeeTransaction;
 
        SET @ResultCode = 4;

        SET @ResultMessage = CONCAT('Deletion failed: ', ERROR_MESSAGE());

    END CATCH

END;

GO
 
----------------------------------------------

          -- Get All Employee

-----------------------------------------------
 

CREATE OR ALTER PROCEDURE sp_GetAllEmployees
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(400) OUTPUT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION GetAllEmployeesTransaction;

        SELECT EmployeeID,
               FullName,
               Email,
               Phone,
               Gender,
               DateOfJoining,
               Designation,
               ExperienceInYears,
               ExperienceInMonths,
               IsActive
        FROM Employees
       -- WHERE IsActive = 1  -- Ensures only active employees
        ORDER BY EmployeeID DESC;  -- Sort in descending order

        SET @ResultCode = 0;
        SET @ResultMessage = 'Employees fetched successfully.';

        COMMIT TRANSACTION GetAllEmployeesTransaction;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION GetAllEmployeesTransaction;

        SET @ResultCode = 4;
        SET @ResultMessage = CONCAT('Fetch failed: ', ERROR_MESSAGE());
    END CATCH
END;
GO

 

 

DECLARE @ResultCode INT,

        @ResultMessage NVARCHAR(400);
 
EXEC sp_GetAllEmployees

     @ResultCode = @ResultCode OUTPUT,

     @ResultMessage = @ResultMessage OUTPUT;
 
SELECT @ResultCode AS ResultCode,

       @ResultMessage AS ResultMessage;
 
---------------------------------------------

            -- GetEmployeeById

---------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_GetEmployeeByID

    @EmployeeID INT,

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY
 
        BEGIN TRANSACTION GetEmployeeByIDTransaction;
 
        IF NOT EXISTS (

            SELECT 1 

            FROM Employees 

            WHERE EmployeeID = @EmployeeID AND IsActive = 1   -- Active only

        )

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Employee not found or inactive.';

            ROLLBACK TRANSACTION GetEmployeeByIDTransaction;

            RETURN;

        END
 
        SELECT EmployeeID,

               FullName,

               Email,

               Phone,

               Gender,

               DateOfJoining,

               Designation,

               ExperienceInYears,

               ExperienceInMonths,

               IsActive

        FROM Employees

        WHERE EmployeeID = @EmployeeID

          AND IsActive = 1;   -- Active only
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Employee fetched successfully.';
 
        COMMIT TRANSACTION GetEmployeeByIDTransaction;
 
    END TRY

    BEGIN CATCH
 
        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION GetEmployeeByIDTransaction;
 
        SET @ResultCode = 4;

        SET @ResultMessage = CONCAT('Fetch failed: ', ERROR_MESSAGE());
 
    END CATCH

END;

GO
 
 -------------------------------------------------------------


 DECLARE @Code INT, @Msg NVARCHAR(400);

EXEC sp_GetAllEmployees
     @ResultCode = @Code OUTPUT,
     @ResultMessage = @Msg OUTPUT;

SELECT @Code, @Msg;
----------------------------------------------------------------------------------

--------------------------------------------

             --Skill Table

--------------------------------------------\\\



ALTER TABLE Skills
ADD IsActive BIT NOT NULL DEFAULT 1;
 
---------------------------------------------

             --sp_AddSkill

---------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_AddSkill

    @SkillName NVARCHAR(150),

    @Description NVARCHAR(500) = NULL,

    @IsActive BIT = 1,
 
    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION AddSkillTransaction;
 
        -- Skill name must be unique among active skills

        IF EXISTS (SELECT 1 FROM Skills WHERE SkillName = @SkillName AND IsActive = 1)

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Skill already exists.';

            ROLLBACK TRANSACTION AddSkillTransaction;

            RETURN;

        END
 
        INSERT INTO Skills (SkillName, Description, IsActive)

        VALUES (@SkillName, @Description, 1);
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Skill added successfully.';
 
        COMMIT TRANSACTION AddSkillTransaction;

    END TRY

    BEGIN CATCH
 
        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION AddSkillTransaction;
 
        SET @ResultCode = 4;

        SET @ResultMessage = CONCAT('AddSkill failed: ', ERROR_MESSAGE());
 
    END CATCH

END;

GO
 

 select * from Skills
 
-------------------------------------------------

             --sp_UpdateSkill

-------------------------------------------------
 

CREATE OR ALTER PROCEDURE sp_UpdateSkill
    @SkillID         INT,
    @SkillName       NVARCHAR(150) = NULL,
    @Description     NVARCHAR(500) = NULL,
    @IsActive        BIT = NULL,   -- optional: allow toggling active flag
    @ResultCode      INT OUTPUT,
    @ResultMessage   NVARCHAR(400) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    BEGIN TRY
        BEGIN TRANSACTION UpdateSkillTransaction;

        -- Normalize optional inputs: treat empty strings as NULL
        SET @SkillName   = NULLIF(LTRIM(RTRIM(@SkillName)), '');
        SET @Description = NULLIF(LTRIM(RTRIM(@Description)), '');

        -- 1) Check if skill exists and is active (as per your original intent)
        IF NOT EXISTS (
            SELECT 1
            FROM Skills
            WHERE SkillID = @SkillID
             -- AND IsActive = 1
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Skill not found or inactive.';
            ROLLBACK TRANSACTION UpdateSkillTransaction;
            RETURN;
        END

        -- 2) If SkillName is provided, ensure uniqueness among active skills
        IF @SkillName IS NOT NULL
        BEGIN
            IF EXISTS (
                SELECT 1
                FROM Skills
                WHERE SkillName = @SkillName
                  AND SkillID <> @SkillID
                  --AND IsActive = 1
            )
            BEGIN
                SET @ResultCode = 4;
                SET @ResultMessage = 'SkillName already exists for another active skill.';
                ROLLBACK TRANSACTION UpdateSkillTransaction;
                RETURN;
            END
        END

        -- 3) Perform the update (only target and only if active)
        UPDATE Skills
        SET
            SkillName   = COALESCE(@SkillName, SkillName),
            Description = COALESCE(@Description, Description),
            IsActive    = COALESCE(@IsActive, IsActive)  -- apply only if provided
        WHERE SkillID = @SkillID;
          --AND IsActive = 1;

        IF @@ROWCOUNT = 0
        BEGIN
            -- Shouldn't happen due to the EXISTS above, but keep it safe
            SET @ResultCode = 4;
            SET @ResultMessage = 'No rows updated. Skill might be inactive or unchanged inputs.';
            ROLLBACK TRANSACTION UpdateSkillTransaction;
            RETURN;
        END

        SET @ResultCode = 0;
        SET @ResultMessage = 'Skill updated successfully.';

        COMMIT TRANSACTION UpdateSkillTransaction;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION UpdateSkillTransaction;

        SET @ResultCode = 4;
        SET @ResultMessage = CONCAT(
            'UpdateSkill failed: ',
            ERROR_MESSAGE(),
            ' (Line ', ERROR_LINE(), ', Number ', ERROR_NUMBER(), ')'
        );
    END CATCH
END;
GO

 
 
 select * from Skills
------------------------------------------------

             --sp_GetAllSkills

-------------------------------------------------

CREATE OR ALTER PROCEDURE sp_GetAllSkills

    @IncludeInactive BIT = 0

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION GetAllSkillsTransaction;
 
        SELECT SkillID,

               SkillName,

               Description,

               IsActive

        FROM Skills

       -- WHERE (@IncludeInactive = 1 OR IsActive = 1);
 
        COMMIT TRANSACTION GetAllSkillsTransaction;
 
    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION GetAllSkillsTransaction;
 
        THROW;

    END CATCH

END;

GO
 
 
---------------------------------------------------------

             -- sp_DeleteSkill

----------------------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_DeleteSkill

    @SkillID INT,

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION DeleteSkillTransaction;
 
        -- Check if Skill exists and is active

        IF NOT EXISTS (SELECT 1 FROM Skills WHERE SkillID = @SkillID AND IsActive = 1)

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Skill not found or already deleted.';

            ROLLBACK TRANSACTION DeleteSkillTransaction;

            RETURN;

        END
 
        UPDATE Skills

        SET IsActive = 0

        WHERE SkillID = @SkillID;
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Skill deleted successfully (soft delete).';
 
        COMMIT TRANSACTION DeleteSkillTransaction;
 
    END TRY

    BEGIN CATCH
 
        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION DeleteSkillTransaction;
 
        SET @ResultCode = 4;

        SET @ResultMessage = CONCAT('DeleteSkill failed: ', ERROR_MESSAGE());
 
    END CATCH

END;

GO

 
------------------------------------------------------------
    Select * from skills

-- VALIDATE BEFORE ADDING
DECLARE @SkillName NVARCHAR(150) = 'SkillX';

-- Check duplication
SELECT SkillID 
FROM Skills
WHERE SkillName = @SkillName AND IsActive = 1;

-- Check lengths
SELECT LEN(@SkillName) AS SkillNameLength;

-----------------------------------------------------------------





----------------------------------------------

              --Project

----------------------------------------------

----------------------------------------------

              --AddProject

----------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_AddProject

    @ProjectName NVARCHAR(200),

    @ClientName NVARCHAR(200) = NULL,

    @Capacity INT,

    @StartDate DATE,

    @EndDate DATE,

    @ProjectStatus NVARCHAR(20) = 'Active',
 
    @StatusCode INT OUTPUT,

    @StatusMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION AddProjectTransaction;
 
        -------------------------------------------------------------------

        -- Validation #1: Duplicate Project Name

        -------------------------------------------------------------------

        IF EXISTS (SELECT 1 FROM Projects WHERE ProjectName = @ProjectName)

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Project name already exists.';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        -------------------------------------------------------------------

        -- Validation #2: Invalid dates

        -------------------------------------------------------------------

        IF @StartDate >= @EndDate

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Invalid date range. StartDate must be < EndDate.';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        -------------------------------------------------------------------

        -- INSERT project

        -------------------------------------------------------------------

        INSERT INTO Projects

        (ProjectName, ClientName, Capacity, StartDate, EndDate, ProjectStatus)

        VALUES

        (@ProjectName, @ClientName, @Capacity, @StartDate, @EndDate, @ProjectStatus);
 
        SET @StatusCode = 0;

        SET @StatusMessage = 'Project added successfully.';
 
        COMMIT TRANSACTION AddProjectTransaction;

    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION;
 
        SET @StatusCode = 4;

        SET @StatusMessage = CONCAT('Add failed: ', ERROR_MESSAGE());

    END CATCH

END;

GO
 
 
--------------------------------------------

          -- UpdateProject

--------------------------------------------
CREATE OR ALTER PROCEDURE sp_UpdateProject

(

    @ProjectID INT,

    @ProjectName NVARCHAR(200) = NULL,

    @ClientName NVARCHAR(200) = NULL,

    @Capacity INT = NULL,

    @StartDate DATE = NULL,

    @EndDate DATE = NULL,

    @ProjectStatus NVARCHAR(20) = NULL,
 
    @StatusCode INT OUTPUT,

    @StatusMessage NVARCHAR(400) OUTPUT

)

AS

BEGIN

    SET NOCOUNT ON;
 
    BEGIN TRY

        BEGIN TRANSACTION UpdateProjectTransaction;
 
        --------------------------------------------------------------------

        -- 1️⃣ Validate Project Exists

        --------------------------------------------------------------------

        IF NOT EXISTS (SELECT 1 FROM Projects WHERE ProjectID = @ProjectID)

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Project not found.';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        --------------------------------------------------------------------

        -- 2️⃣ Duplicate Name Check

        --------------------------------------------------------------------

        IF @ProjectName IS NOT NULL AND EXISTS (

            SELECT 1 FROM Projects 

            WHERE ProjectName = @ProjectName AND ProjectID <> @ProjectID

        )

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Project name already exists.';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        --------------------------------------------------------------------

        -- 3️⃣ Date Validation

        --------------------------------------------------------------------

        IF @StartDate IS NOT NULL AND @EndDate IS NOT NULL AND @StartDate >= @EndDate

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Invalid date range.';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        --------------------------------------------------------------------

        -- 4️⃣ Capture Reallocation Candidates (if status becomes Active)

        --------------------------------------------------------------------

        DECLARE @PrevEmployees TABLE (

            EmployeeID INT,

            AllocationStartDate DATE,

            AllocationEndDate DATE,

            AllocationPercentage DECIMAL(5,2)

        );
 
        IF @ProjectStatus = 'Active'

        BEGIN

            INSERT INTO @PrevEmployees (EmployeeID, AllocationStartDate, AllocationEndDate, AllocationPercentage)

            SELECT EmployeeID, AllocationStartDate, AllocationEndDate, AllocationPercentage

            FROM Allocations

            WHERE ProjectID = @ProjectID

              AND AllocationEndDate IS NOT NULL

              AND AllocationEndDate < CAST(GETDATE() AS DATE);  -- must be exited project

        END
 
        --------------------------------------------------------------------

        -- 5️⃣ Update Project

        --------------------------------------------------------------------

        UPDATE Projects

        SET 

            ProjectName = COALESCE(@ProjectName, ProjectName),

            ClientName = COALESCE(@ClientName, ClientName),

            Capacity = COALESCE(@Capacity, Capacity),

            StartDate = COALESCE(@StartDate, StartDate),

            EndDate = COALESCE(@EndDate, EndDate),

            ProjectStatus = COALESCE(@ProjectStatus, ProjectStatus)

        WHERE ProjectID = @ProjectID;
 
        --------------------------------------------------------------------

        -- 6️⃣ Reallocate from Bench (only if status became Active)

        --------------------------------------------------------------------

               --------------------------------------------------------------------

        -- 6️⃣ Reallocate from Bench (only if status became Active)

        --------------------------------------------------------------------

        IF @ProjectStatus = 'Active'

        BEGIN

            DECLARE @EmpID INT, @Pct DECIMAL(5,2);
 
            DECLARE ReallocCursor CURSOR FOR

            SELECT DISTINCT A.EmployeeID, A.AllocationPercentage

            FROM Allocations A

            WHERE A.ProjectID = @ProjectID

            AND A.AllocationEndDate < CAST(GETDATE() AS DATE);  -- exit completed
 
            OPEN ReallocCursor;

            FETCH NEXT FROM ReallocCursor INTO @EmpID, @Pct;
 
            WHILE @@FETCH_STATUS = 0

            BEGIN

                -- Only allocate if employee is currently free

                IF NOT EXISTS (

                    SELECT 1

                    FROM Allocations

                    WHERE EmployeeID = @EmpID

                      AND COALESCE(AllocationEndDate, CAST(GETDATE() AS DATE)) >= CAST(GETDATE() AS DATE)

                )

                BEGIN

                    INSERT INTO Allocations 

                        (EmployeeID, ProjectID, AllocationStartDate, AllocationEndDate, AllocationPercentage)

                    VALUES

                        (@EmpID, @ProjectID, CAST(GETDATE() AS DATE), NULL, @Pct);

                END
 
                FETCH NEXT FROM ReallocCursor INTO @EmpID, @Pct;

            END
 
            CLOSE ReallocCursor;

            DEALLOCATE ReallocCursor;

        END
 
        --------------------------------------------------------------------

        -- SUCCESS

        --------------------------------------------------------------------

        COMMIT TRANSACTION;

        SET @StatusCode = 0;

        SET @StatusMessage = 'Project updated and employees reallocated if available.';

    END TRY
 
    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION;
 
        SET @StatusCode = 4;

        SET @StatusMessage = ERROR_MESSAGE();

    END CATCH

END

GO
 
 
------------------------------------------------------------------

                   -- GetAllProjects

------------------------------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_GetAllProjects

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION;
 
        SELECT ProjectID, ProjectName, ClientName, Capacity,

               StartDate, EndDate, ProjectStatus

        FROM Projects

        ORDER BY ProjectID DESC;  -- Sort in descending order
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Projects fetched successfully.';
 
        COMMIT TRANSACTION;

    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION;
 
        SET @ResultCode = 4;

        SET @ResultMessage = ERROR_MESSAGE();

    END CATCH

END;

GO




 
 select * from Projects
 

DECLARE @ResultCode INT,

        @ResultMessage NVARCHAR(400);
 
EXEC sp_GetAllProjects

     @ResultCode = @ResultCode OUTPUT,

     @ResultMessage = @ResultMessage OUTPUT;
 
SELECT @ResultCode AS ResultCode,

       @ResultMessage AS ResultMessage;
 
 
-------------------------------------------------

           -- GetProjectById

-------------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_GetProjectById

    @ProjectID INT,

    @StatusCode INT OUTPUT,

    @StatusMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION;
 
        IF NOT EXISTS (SELECT 1 FROM Projects WHERE ProjectID = @ProjectID)

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Project not found.';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        SELECT ProjectID, ProjectName, ClientName, Capacity,

               StartDate, EndDate, ProjectStatus

        FROM Projects

        WHERE ProjectID = @ProjectID;
 
        SET @StatusCode = 0;

        SET @StatusMessage = 'Project fetched successfully.';
 
        COMMIT TRANSACTION;

    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION;
 
        SET @StatusCode = 4;

        SET @StatusMessage = ERROR_MESSAGE();

    END CATCH

END;

GO
 
-------------------------------------------------

                 --SoftDeleteProjectByStatus

-------------------------------------------------
 
CREATE OR ALTER PROCEDURE SoftDeleteProject

    @ProjectID INT,

    @StatusCode INT OUTPUT,

    @StatusMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    SET NOCOUNT ON;
 
    BEGIN TRY

        BEGIN TRANSACTION SoftDeleteProjectTran;
 
        -- 1. Check if project exists

        IF NOT EXISTS (SELECT 1 FROM Projects WHERE ProjectID = @ProjectID)

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Project not found.';

            ROLLBACK TRANSACTION SoftDeleteProjectTran;

            RETURN;

        END
 
        -- 2. Check if already inactive

        IF EXISTS (SELECT 1 FROM Projects WHERE ProjectID = @ProjectID AND ProjectStatus = 'Inactive')

        BEGIN

            SET @StatusCode = 4;

            SET @StatusMessage = 'Project is already inactive (soft deleted).';

            ROLLBACK TRANSACTION SoftDeleteProjectTran;

            RETURN;

        END
 
        -- 3. Soft delete by marking as inactive

        UPDATE Projects

        SET ProjectStatus = 'Inactive'

        WHERE ProjectID = @ProjectID;
 
        SET @StatusCode = 0;

        SET @StatusMessage = 'Project marked as inactive (soft deleted).';
 
        COMMIT TRANSACTION SoftDeleteProjectTran;
 
    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION SoftDeleteProjectTran;
 
        SET @StatusCode = 4;

        SET @StatusMessage = ERROR_MESSAGE();

    END CATCH

END

GO


DECLARE @StatusCode INT,
        @StatusMessage NVARCHAR(400);

EXEC SoftDeleteProject
    @ProjectID = 13,           -- Replace with the actual ProjectID
    @StatusCode = @StatusCode OUTPUT,
    @StatusMessage = @StatusMessage OUTPUT;

SELECT @StatusCode AS StatusCode,
       @StatusMessage AS StatusMessage;


select * from Projects
SELECT ProjectID, ProjectName, ProjectStatus
FROM Projects
WHERE ProjectID = 10;


DECLARE 
    @ProjectID INT = 10,
    @ProjectName NVARCHAR(200) = 'UpdatedName',
    @ClientName NVARCHAR(200) = 'UpdatedClient',
    @Capacity INT = 30,
    @StartDate DATE = '2025-01-01',
    @EndDate DATE = '2025-05-01';

-- Exists check
SELECT * FROM Projects WHERE ProjectID = 10;

-- Duplicate project name check
IF (@ProjectName IS NOT NULL)
BEGIN
    SELECT * 
    FROM Projects
    WHERE ProjectName = @ProjectName
      AND ProjectID <> @ProjectID;
END

-- Capacity validation
IF (@Capacity IS NOT NULL)
BEGIN
    SELECT CASE WHEN @Capacity <= 0 THEN 'Invalid Capacity' ELSE 'Valid Capacity' END;
END

-- Date validation
IF (@StartDate IS NOT NULL AND @EndDate IS NOT NULL)
BEGIN
    SELECT CASE WHEN @StartDate >= @EndDate THEN 'Invalid Range' ELSE 'Valid Range' END;
END


--DECLARE ProjectID  = 15;

-- Exists check
SELECT * FROM Projects WHERE ProjectID = 10;

-- Already inactive?
SELECT * FROM Projects WHERE ProjectID = 10 AND ProjectStatus = 'Inactive';

-- Check dependencies
SELECT * 
FROM Allocations 
WHERE ProjectID = 10;



-------------------------------------------------------



CREATE TABLE ProjectSkills (

    ProjectID INT NOT NULL,

    SkillID INT NOT NULL,

    PRIMARY KEY (ProjectID, SkillID),

    CONSTRAINT FK_ProjectSkills_Project FOREIGN KEY (ProjectID)

        REFERENCES Projects(ProjectID) ON DELETE CASCADE,

    CONSTRAINT FK_ProjectSkills_Skill FOREIGN KEY (SkillID)

        REFERENCES Skills(SkillID) ON DELETE CASCADE

);

GO
 
INSERT INTO ProjectSkills (ProjectID, SkillID)

VALUES

-- CRM System (ProjectID 1)

(1, 3),  -- C#

(1, 21), -- ADO.NET

(1, 14), -- Git

(1, 6),  -- SQL
 
-- E-Commerce Platform (ProjectID 2)

(2, 4),  -- JavaScript

(2, 9),  -- React

(2, 10), -- Angular

(2, 6),  -- SQL
 
-- HR Management Portal (ProjectID 3)

(3, 2),  -- Java

(3, 6),  -- SQL

(3, 15), -- DevOps

(3, 14), -- Git
 
-- Banking App Upgrade (ProjectID 4)

(4, 2),  -- Java

(4, 6),  -- SQL

(4, 18), -- Cyber Security

(4, 15), -- DevOps
 
-- Healthcare Analytics (ProjectID 5)

(5, 1),  -- Python

(5, 17), -- Data Analysis

(5, 16), -- Machine Learning

(5, 14), -- Git
 
-- AI Chatbot Development (ProjectID 6)

(6, 22), -- Generative AI

(6, 1),  -- Python

(6, 20), -- Flask

(6, 14), -- Git
 
-- Cloud Migration (ProjectID 7)

(7, 7),  -- Azure

(7, 8),  -- AWS

(7, 12), -- Docker

(7, 13), -- Kubernetes
 
-- Inventory Management System (ProjectID 8)

(8, 4),  -- JavaScript

(8, 9),  -- React

(8, 7),  -- Azure

(8, 6),  -- SQL
 
-- PowerApps Workflow Automation (ProjectID 9)

(9, 23), -- PowerApps

(9, 21), -- ADO.NET

(9, 6),  -- SQL
 
-- Generative AI Content Tool (ProjectID 10)

(10, 22), -- Generative AI

(10, 1),  -- Python

(10, 16), -- Machine Learning

(10, 14); -- Git

GO
 

 select * from ProjectSkills
-------------------------------------------------------------------



DROP PROCEDURE IF EXISTS sp_AllocateEmployee;
GO
 
CREATE PROCEDURE sp_AllocateEmployee
    @EmployeeID INT,
    @ProjectID INT,
    @AllocationStartDate DATE,
    @AllocationEndDate DATE = NULL,
    @AllocationPercentage DECIMAL(5,2),
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
AS
BEGIN
    DECLARE @TotalPercentage DECIMAL(5,2);
 
    BEGIN TRY
        BEGIN TRANSACTION AllocateEmployeeTransaction;
 
        -------------------------------------------------
        -- Validate Employee Active
        -------------------------------------------------
        IF NOT EXISTS (
            SELECT 1 FROM Employees 
            WHERE EmployeeID = @EmployeeID AND IsActive = 1
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid employee or employee inactive';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END
 
        -------------------------------------------------
        -- Validate Employee has at least 1 skill
        -------------------------------------------------
        IF NOT EXISTS (
            SELECT 1 FROM EmployeeSkills 
            WHERE EmployeeID = @EmployeeID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Employee has no skills assigned';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END
 
        -------------------------------------------------
        -- Validate Project
        -------------------------------------------------
        IF NOT EXISTS (
            SELECT 1 FROM Projects WHERE ProjectID = @ProjectID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid project';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END
 
        -------------------------------------------------
        -- Date Validation
        -------------------------------------------------
        IF (@AllocationStartDate IS NULL
            OR DATENAME(WEEKDAY, @AllocationStartDate) IN ('Saturday','Sunday')
            OR EXISTS (SELECT 1 FROM Holidays WHERE HolidayDate = @AllocationStartDate)
            OR (@AllocationEndDate IS NOT NULL AND @AllocationEndDate <= @AllocationStartDate))
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid dates: Must be working day & End > Start';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END
 
        -------------------------------------------------
        -- Duplicate Allocation (Same Employee-Same Project)
        -------------------------------------------------
        IF EXISTS (
            SELECT 1 
            FROM Allocations 
            WHERE EmployeeID = @EmployeeID AND ProjectID = @ProjectID
        )
        BEGIN
            SET @ResultCode = 1;
            SET @ResultMessage = 'Employee already assigned to this project';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END
 
 
        -------------------------------------------------
        -- Allocation % must be > 0
        -------------------------------------------------
        IF (@AllocationPercentage <= 0)
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Allocation percentage must be > 0';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END
 
        -------------------------------------------------
        -- Calculate overlapping allocation percent
        -------------------------------------------------
        SELECT @TotalPercentage = COALESCE(SUM(AllocationPercentage), 0)
        FROM Allocations
        WHERE EmployeeID = @EmployeeID
          AND AllocationStartDate <= ISNULL(@AllocationEndDate, '9999-12-31')
          AND ISNULL(AllocationEndDate, '9999-12-31') >= @AllocationStartDate;
 
        IF (@TotalPercentage + @AllocationPercentage > 100)
        BEGIN
            SET @ResultCode = 5;
            SET @ResultMessage = 'Allocation exceeds 100% workload';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END
 
        -------------------------------------------------
        -- Insert Allocation
        -------------------------------------------------
        INSERT INTO Allocations 
            (EmployeeID, ProjectID, AllocationStartDate, AllocationEndDate, AllocationPercentage)
        VALUES 
            (@EmployeeID, @ProjectID, @AllocationStartDate, @AllocationEndDate, @AllocationPercentage);
 
        COMMIT TRANSACTION AllocateEmployeeTransaction;
        SET @ResultCode = 0;
        SET @ResultMessage = 'Employee allocated successfully';
 
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION AllocateEmployeeTransaction;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

-------test
DECLARE @Code INT, @Msg NVARCHAR(200);
 
EXEC sp_AllocateEmployee
    @EmployeeID = 6,
    @ProjectID = 5,
    @AllocationStartDate = '2025-12-14', -- Sunday
    @AllocationEndDate = '2026-1-20',
    @AllocationPercentage = 100,
    @ResultCode = @Code OUTPUT,
    @ResultMessage = @Msg OUTPUT;
 
SELECT @Code AS ResultCode, @Msg AS ResultMessage;

 

CREATE PROCEDURE sp_AllocateEmployee
    @EmployeeID INT,
    @ProjectID INT,
    @AllocationStartDate DATE,
    @AllocationEndDate DATE = NULL,
    @AllocationPercentage DECIMAL(5,2),
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
AS
BEGIN
    DECLARE @TotalPercentage DECIMAL(5,2);

    BEGIN TRY
        BEGIN TRANSACTION AllocateEmployeeTransaction;

        -- Validate employee
        IF NOT EXISTS (
            SELECT 1 FROM Employees WHERE EmployeeID = @EmployeeID AND IsActive = 1
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid employee: Does not exist or inactive';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- Validate employee has at least ONE skill
        IF NOT EXISTS (
            SELECT 1 FROM EmployeeSkills WHERE EmployeeID = @EmployeeID
        )
        BEGIN
            SET @ResultCode = 6;
            SET @ResultMessage = 'Employee has no skills assigned. Please add skills before allocation.';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- Validate project
        IF NOT EXISTS (
            SELECT 1 FROM Projects WHERE ProjectID = @ProjectID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid project: Project not found';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- Validate working dates
        IF (@AllocationStartDate IS NULL
            OR DATENAME(WEEKDAY, @AllocationStartDate) IN ('Saturday','Sunday')
            OR EXISTS (SELECT 1 FROM Holidays WHERE HolidayDate = @AllocationStartDate)
            OR (@AllocationEndDate IS NOT NULL AND @AllocationEndDate <= @AllocationStartDate))
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid dates: Must be a working day and end date must be after start date';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- Duplicate assignment
        IF EXISTS (
            SELECT 1 FROM Allocations WHERE EmployeeID = @EmployeeID AND ProjectID = @ProjectID
        )
        BEGIN
            SET @ResultCode = 1;
            SET @ResultMessage = 'Employee already assigned to this project';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- Overlap check
        IF EXISTS (
            SELECT 1
            FROM Allocations
            WHERE EmployeeID = @EmployeeID
            AND COALESCE(AllocationEndDate, @AllocationEndDate) > @AllocationStartDate
            AND COALESCE(@AllocationEndDate, AllocationEndDate) > AllocationStartDate
        )
        BEGIN
            SET @ResultCode = 3;
            SET @ResultMessage = 'Employee already allocated on these dates';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- Validate positive percentage
        IF (@AllocationPercentage <= 0)
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Allocation percentage must be greater than 0';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- Ensure workload <= 100%
        SELECT @TotalPercentage = COALESCE(SUM(AllocationPercentage), 0)
        FROM Allocations
        WHERE EmployeeID = @EmployeeID
          AND AllocationEndDate IS NULL;

        IF (@TotalPercentage + @AllocationPercentage > 100)
        BEGIN
            SET @ResultCode = 5;
            SET @ResultMessage = 'Cannot allocate: Employee workload exceeds 100%';
            ROLLBACK TRANSACTION AllocateEmployeeTransaction;
            RETURN;
        END

        -- INSERT Allocation
        INSERT INTO Allocations (EmployeeID, ProjectID, AllocationStartDate, AllocationEndDate, AllocationPercentage)
        VALUES (@EmployeeID, @ProjectID, @AllocationStartDate, @AllocationEndDate, @AllocationPercentage);

        COMMIT TRANSACTION AllocateEmployeeTransaction;
        SET @ResultCode = 0;
        SET @ResultMessage = 'Employee allocated successfully';

    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION AllocateEmployeeTransaction;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

--

--(checking the stored procedure) Execute allocation stored procedure and capture output status code

DECLARE @Code INT, @Msg NVARCHAR(200);

EXEC sp_AllocateEmployee
    @EmployeeID = 1,
    @ProjectID = 3,
    @AllocationStartDate = '2026-2-16',
    @AllocationEndDate = '2026-3-27',
    @AllocationPercentage = 50.00,
    @ResultCode = @Code OUTPUT,
    @ResultMessage = @Msg OUTPUT;

SELECT @Code AS ResultCode, @Msg AS ResultMessage;

Select * from Allocations


-- sp_EndAllocation
 
DROP PROCEDURE IF EXISTS sp_EndAllocation;

GO
 
CREATE PROCEDURE sp_EndAllocation

    @EmployeeID INT,

    @ProjectID INT,

    @NewEndDate DATE,

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(200) OUTPUT

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION EndAllocationTransaction;
 
        -- Validate employee

        IF NOT EXISTS (

            SELECT 1 FROM Employees WHERE EmployeeID = @EmployeeID AND IsActive = 1

        )

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Invalid employee or employee inactive';

            ROLLBACK TRANSACTION EndAllocationTransaction;

            RETURN;

        END

        -- Validate project & must be ACTIVE

        IF NOT EXISTS (

            SELECT 1

            FROM Projects

            WHERE ProjectID = @ProjectID

              AND ProjectStatus = 'Active'

        )

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Invalid or inactive project';

            ROLLBACK TRANSACTION EndAllocationTransaction;

            RETURN;

        END
 
        DECLARE @CurrentStartDate DATE;
 
        -- Get active allocation (NULL end OR future end date)

        SELECT TOP 1 @CurrentStartDate = AllocationStartDate

        FROM Allocations

        WHERE EmployeeID = @EmployeeID

          AND ProjectID = @ProjectID

          AND (AllocationEndDate IS NULL OR AllocationEndDate > CAST(GETDATE() AS DATE));
 
        IF (@CurrentStartDate IS NULL)

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'No active allocation found for this employee';

            ROLLBACK TRANSACTION EndAllocationTransaction;

            RETURN;

        END
 
        -- Validate end date: must be > start date

        IF (@NewEndDate <= @CurrentStartDate)

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'New end date must be after current allocation start date';

            ROLLBACK TRANSACTION EndAllocationTransaction;

            RETURN;

        END
 
        -- Validate working day (no weekends or holidays)

        IF (DATENAME(WEEKDAY, @NewEndDate) IN ('Saturday','Sunday')

            OR EXISTS (SELECT 1 FROM Holidays WHERE HolidayDate = @NewEndDate))

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'New end date must be a valid working day';

            ROLLBACK TRANSACTION EndAllocationTransaction;

            RETURN;

        END
 
        -- Update allocation end date

        UPDATE Allocations

        SET AllocationEndDate = @NewEndDate

        WHERE EmployeeID = @EmployeeID

          AND ProjectID = @ProjectID

          AND (AllocationEndDate IS NULL OR AllocationEndDate > CAST(GETDATE() AS DATE));
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Allocation ended successfully';
 
        COMMIT TRANSACTION EndAllocationTransaction;

    END TRY

    BEGIN CATCH

        ROLLBACK TRANSACTION EndAllocationTransaction;

        SET @ResultCode = 4;

        SET @ResultMessage = ERROR_MESSAGE();

    END CATCH

END

GO
 
 
--
 
--(checking the storred procedure) 

DECLARE @Code INT, @Msg NVARCHAR(200);
 
EXEC sp_EndAllocation

    @EmployeeID = 12,

    @ProjectID = 6,

    @NewEndDate = '2026-03-06',

    @ResultCode = @Code OUTPUT,

    @ResultMessage = @Msg OUTPUT;
 
SELECT @Code AS ResultCode, @Msg AS ResultMessage;

SELECT * FROM Allocations WHERE EmployeeID = 12;
 

--------------------------------------------------------------------------------------------

DROP PROCEDURE IF EXISTS sp_GetBenchEmployeesList;
GO

CREATE PROCEDURE sp_GetBenchEmployeesList
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION BenchListTransaction;

        SET @ResultCode = 0;
        SET @ResultMessage = 'Bench employee list generated successfully';

        SELECT 
            E.EmployeeID,
            E.FullName,
            E.Designation,
            COALESCE(E.ExperienceInYears, 0) AS ExperienceYears,
            COALESCE(E.ExperienceInMonths, 0) AS ExperienceMonths
        FROM Employees E
        LEFT JOIN Allocations A
            ON E.EmployeeID = A.EmployeeID
            AND A.AllocationStartDate <= CAST(GETDATE() AS DATE)
            AND COALESCE(A.AllocationEndDate, CAST(GETDATE() AS DATE)) >= CAST(GETDATE() AS DATE)
        WHERE E.IsActive = 1
          AND A.EmployeeID IS NULL;

        COMMIT TRANSACTION BenchListTransaction;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION BenchListTransaction;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

------
--(checking the stored procedure - bench employee)
DECLARE @ResultCode INT, @ResultMessage NVARCHAR(200);

EXEC sp_GetBenchEmployeesList
    @ResultCode = @ResultCode OUTPUT,
    @ResultMessage = @ResultMessage OUTPUT;

SELECT @ResultCode AS ResultCode, @ResultMessage AS Message;

select * from Employees
select * from Allocations

update Employees
set FullName = 'Rahuraam'
where EmployeeID =1


DROP PROCEDURE IF EXISTS sp_GetBenchPercentage;
GO

CREATE PROCEDURE sp_GetBenchPercentage
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION BenchPercentTransaction;

        SET @ResultCode = 0;
        SET @ResultMessage = 'Bench percentage report generated successfully';

        SELECT
            TotalActiveEmployees = 
                (SELECT COUNT(*) FROM Employees WHERE IsActive = 1),

            BenchEmployees =
                (SELECT COUNT(*)
                 FROM Employees E
                 LEFT JOIN Allocations A
                     ON E.EmployeeID = A.EmployeeID
                     AND A.AllocationStartDate <= CAST(GETDATE() AS DATE)
                     AND COALESCE(A.AllocationEndDate, CAST(GETDATE() AS DATE)) >= CAST(GETDATE() AS DATE)
                 WHERE E.IsActive = 1
                   AND A.EmployeeID IS NULL),

            BenchPercentage =
                CAST(
                    ROUND(
                        (
                            (SELECT COUNT(*)
                             FROM Employees E
                             LEFT JOIN Allocations A
                                ON E.EmployeeID = A.EmployeeID
                                AND A.AllocationStartDate <= CAST(GETDATE() AS DATE)
                                AND COALESCE(A.AllocationEndDate, CAST(GETDATE() AS DATE)) >= CAST(GETDATE() AS DATE)
                             WHERE E.IsActive = 1
                               AND A.EmployeeID IS NULL)
                            * 100.0
                            /
                            NULLIF((SELECT COUNT(*) FROM Employees WHERE IsActive = 1), 0)
                        )
                    , 2)
                AS DECIMAL(5,2))  -- Force 2 digits max after decimal
        ;

        COMMIT TRANSACTION BenchPercentTransaction;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION BenchPercentTransaction;

        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

------
--(query for chercking the sp)
DECLARE @Code INT, @Msg NVARCHAR(200);

EXEC sp_GetBenchPercentage
    @ResultCode = @Code OUTPUT,
    @ResultMessage = @Msg OUTPUT;

SELECT @Code AS ResultCode, @Msg AS Message;


--sp_GetBenchSkills

DROP PROCEDURE IF EXISTS sp_GetBenchSkills;
GO

CREATE PROCEDURE sp_GetBenchSkills
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION BenchSkillsTransaction;

        SET @ResultCode = 0;
        SET @ResultMessage = 'Bench skills report generated successfully';

        SELECT 
            E.EmployeeID,
            E.FullName,
            COALESCE(
                STRING_AGG(S.SkillName, ', ') WITHIN GROUP (ORDER BY S.SkillName),
                'No Skills'
            ) AS Skills
        FROM Employees E
        LEFT JOIN Allocations A
            ON E.EmployeeID = A.EmployeeID
            AND A.AllocationStartDate <= CAST(GETDATE() AS DATE)
            AND COALESCE(A.AllocationEndDate, CAST(GETDATE() AS DATE)) >= CAST(GETDATE() AS DATE)
        LEFT JOIN EmployeeSkills ES ON E.EmployeeID = ES.EmployeeID
        LEFT JOIN Skills S ON ES.SkillID = S.SkillID
        WHERE E.IsActive = 1
          AND A.EmployeeID IS NULL   -- => Bench today
        GROUP BY E.EmployeeID, E.FullName;

        COMMIT TRANSACTION BenchSkillsTransaction;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION BenchSkillsTransaction;

        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO
----
--(query to check the sp)
DECLARE @Code INT, @Msg NVARCHAR(200);

EXEC sp_GetBenchSkills
    @ResultCode = @Code OUTPUT,
    @ResultMessage = @Msg OUTPUT;

SELECT @Code AS ResultCode, @Msg AS Message;
-------------------------
--sp_GetRelevantEmployeesForProject


DROP PROCEDURE IF EXISTS sp_GetRelevantEmployeesForProject;
GO
CREATE PROCEDURE sp_GetRelevantEmployeesForProject
    @ProjectID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION RelevantEmpTransaction;

        DECLARE @ProjectStartDate DATE;
        DECLARE @TotalProjectSkills INT;

        -- Validate project & get start date
        SELECT @ProjectStartDate = StartDate
        FROM Projects
        WHERE ProjectID = @ProjectID;

        IF @ProjectStartDate IS NULL
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid project: Not found or missing start date';
            ROLLBACK TRANSACTION RelevantEmpTransaction;
            RETURN;
        END

        -- Get total skills needed for this project
        SELECT @TotalProjectSkills = COUNT(*)
        FROM ProjectSkills
        WHERE ProjectID = @ProjectID;

        IF @TotalProjectSkills = 0
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Project has no skills mapped';
            ROLLBACK TRANSACTION RelevantEmpTransaction;
            RETURN;
        END

        ------------------------------------------
        -- Main Query: Skill Match and Availability
        ------------------------------------------
        SELECT 
            E.EmployeeID,
            E.FullName,
            E.Designation,
            E.ExperienceInYears,
            E.ExperienceInMonths,

            MatchedSkillCount = COUNT(ES.SkillID),

            SkillMatchPercentage = 
                CAST( (COUNT(ES.SkillID) * 100.0) / @TotalProjectSkills AS DECIMAL(5,2) ),

            MatchingSkills = STRING_AGG(S.SkillName, ', '),

            AvailabilityStatus = 
                CASE 
                    WHEN NOT EXISTS (
                        SELECT 1 
                        FROM Allocations A2
                        WHERE A2.EmployeeID = E.EmployeeID 
                        AND A2.AllocationEndDate >= @ProjectStartDate
                    ) 
                    THEN 'Available'
                    ELSE 'Available Soon'
                END
        FROM Employees E
        JOIN EmployeeSkills ES 
            ON E.EmployeeID = ES.EmployeeID
        JOIN Skills S 
            ON S.SkillID = ES.SkillID
        JOIN ProjectSkills PS 
            ON PS.SkillID = ES.SkillID
           AND PS.ProjectID = @ProjectID

        -- Employee must be free before project start
        WHERE 
            E.IsActive = 1
            AND NOT EXISTS (
                SELECT 1 
                FROM Allocations A
                WHERE A.EmployeeID = E.EmployeeID
                AND A.AllocationEndDate >= @ProjectStartDate
            )

        GROUP BY 
            E.EmployeeID, E.FullName,
            E.Designation,
            E.ExperienceInYears,
            E.ExperienceInMonths

        HAVING COUNT(ES.SkillID) > 0  -- at least 1 matching skill

        ORDER BY 
            SkillMatchPercentage DESC,
            E.ExperienceInYears DESC,
            E.ExperienceInMonths DESC;

        SET @ResultCode = 0;
        SET @ResultMessage = 'Relevant employees fetched successfully';

        COMMIT TRANSACTION RelevantEmpTransaction;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION RelevantEmpTransaction;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO


--testing


DECLARE 
    @ResultCode INT,
    @ResultMessage NVARCHAR(200);

EXEC sp_GetRelevantEmployeesForProject
    @ProjectID = 10,          -- 🔁 Change this as needed
    @ResultCode = @ResultCode OUTPUT,
    @ResultMessage = @ResultMessage OUTPUT;

SELECT 
    @ResultCode AS ResultCode,
    @ResultMessage AS ResultMessage;



-----------------------

  CREATE OR ALTER PROCEDURE sp_GetRelevantEmployeesForProject
(
    @ProjectID INT
)
AS
BEGIN

    /* --------------------------------------------
       1. Get all required skills for the project
    --------------------------------------------- */
    DECLARE @RequiredSkills TABLE (SkillID INT);

    INSERT INTO @RequiredSkills (SkillID)
    SELECT SkillID
    FROM ProjectSkills
    WHERE ProjectID = @ProjectID;

    DECLARE @TotalRequiredSkills INT =
    (SELECT COUNT(*) FROM @RequiredSkills);

    /* --------------------------------------------
       2. Match employees who have these skills
    --------------------------------------------- */
    ;WITH EmployeeSkillMatch AS
    (
        SELECT 
            e.EmployeeID,
            e.FullName,
            e.ExperienceInYears,
            e.ExperienceInMonths,
            COUNT(es.SkillID) AS MatchingSkills
        FROM Employees e
        INNER JOIN EmployeeSkills es 
            ON e.EmployeeID = es.EmployeeID
        INNER JOIN @RequiredSkills rs
            ON es.SkillID = rs.SkillID
        GROUP BY 
            e.EmployeeID, 
            e.FullName,
            e.ExperienceInYears,
            e.ExperienceInMonths
    ),

    /* --------------------------------------------
       3. Employee availability
    --------------------------------------------- */
    EmployeeAvailability AS
    (
        SELECT 
            e.EmployeeID,
            CASE 
                WHEN EXISTS 
                (
                    SELECT 1 
                    FROM Allocations a
                    WHERE a.EmployeeID = e.EmployeeID
                      AND GETDATE() BETWEEN a.AllocationStartDate AND a.AllocationEndDate
                )
                THEN 0  -- Busy
                ELSE 1  -- Available
            END AS IsAvailable
        FROM Employees e
    )

    SELECT 
        esm.EmployeeID,
        esm.FullName,
        esm.ExperienceInYears,
        esm.ExperienceInMonths,
        esm.MatchingSkills,
        @TotalRequiredSkills AS TotalRequiredSkills,
        CAST((esm.MatchingSkills * 100.0) / @TotalRequiredSkills AS DECIMAL(5,2)) AS SkillMatchPercentage,
        ea.IsAvailable
    FROM EmployeeSkillMatch esm
    INNER JOIN EmployeeAvailability ea 
        ON esm.EmployeeID = ea.EmployeeID
    ORDER BY SkillMatchPercentage DESC, ea.IsAvailable DESC;

END


EXEC sp_GetRelevantEmployeesForProject @ProjectID = 2;

================================================================================


----------------------------------------------------

              -- Reporting

------------------------------------------------------
 
--------------------------------------------------------

             --GetProjectUtilizationReport

--------------------------------------------------------
 
CREATE OR ALTER PROCEDURE sp_GetProjectUtilizeReport

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY
 
        BEGIN TRANSACTION GetProjectUtilizeReportTrans;
 
        -- Project Summary

        SELECT 

            P.ProjectID,

            P.ProjectName,

            P.ClientName,

            P.Capacity,

            COUNT(A.EmployeeID) AS AssignedCount,

            (P.Capacity - COUNT(A.EmployeeID)) AS AvailableSlots

        FROM Projects P

        LEFT JOIN Allocations A 

            ON P.ProjectID = A.ProjectID

            AND (A.AllocationEndDate IS NULL OR A.AllocationEndDate >= GETDATE())

        WHERE P.ProjectStatus = 'Active'

        GROUP BY 

            P.ProjectID, P.ProjectName, P.ClientName, P.Capacity;
 
        -- Employees Assigned List

        SELECT 

            P.ProjectID,

            P.ProjectName,

            E.EmployeeID,

            E.FullName,

            A.AllocationStartDate,

            A.AllocationEndDate

            

        FROM Projects P

        INNER JOIN Allocations A ON P.ProjectID = A.ProjectID

        INNER JOIN Employees E ON E.EmployeeID = A.EmployeeID

        WHERE P.ProjectStatus = 'Active'

          AND (A.AllocationEndDate IS NULL OR A.AllocationEndDate >= GETDATE())

        ORDER BY P.ProjectID, E.FullName;
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Project utilization report fetched successfully.';
 
        COMMIT TRANSACTION GetProjectUtilizeReportTrans;
 
    END TRY

    BEGIN CATCH
 
        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION GetProjectUtilizeReportTrans;
 
        SET @ResultCode = 4;

        SET @ResultMessage = CONCAT('Failed: ', ERROR_MESSAGE());
 
    END CATCH

END;

GO
 
-----------------------------------------------------------

               --GetSkillAvailabilityReport

------------------------------------------------------------

CREATE OR ALTER PROCEDURE sp_GetSkillAvailReport

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(400) OUTPUT

AS

BEGIN

    BEGIN TRY
 
        BEGIN TRANSACTION GetSkillAvailReportTransaction;
 
        SELECT 

            S.SkillID,

            S.SkillName,
 
            -- Total employees having this skill

            (SELECT COUNT(*)

             FROM EmployeeSkills ES2

             WHERE ES2.SkillID = S.SkillID) AS TotalEmployees,
 
            -- Employees on bench (NO active allocation today)

            (

                SELECT COUNT(*)

                FROM EmployeeSkills ES3

                INNER JOIN Employees E

                    ON ES3.EmployeeID = E.EmployeeID

                LEFT JOIN Allocations A

                    ON ES3.EmployeeID = A.EmployeeID

                    AND A.AllocationStartDate <= CAST(GETDATE() AS DATE)

                    AND COALESCE(A.AllocationEndDate, CAST(GETDATE() AS DATE)) >= CAST(GETDATE() AS DATE)

                WHERE ES3.SkillID = S.SkillID

                  AND E.IsActive = 1

                  AND A.EmployeeID IS NULL

            ) AS AvailableEmployees,
 
            -- Employees allocated (NOT Bench)

            (

                SELECT COUNT(*)

                FROM EmployeeSkills ES4

                INNER JOIN Employees E2

                    ON ES4.EmployeeID = E2.EmployeeID

                INNER JOIN Allocations A2

                    ON ES4.EmployeeID = A2.EmployeeID

                    AND A2.AllocationStartDate <= CAST(GETDATE() AS DATE)

                    AND COALESCE(A2.AllocationEndDate, CAST(GETDATE() AS DATE)) >= CAST(GETDATE() AS DATE)

                WHERE ES4.SkillID = S.SkillID

                  AND E2.IsActive = 1

            ) AS AllocatedEmployees
 
        FROM Skills S

        ORDER BY S.SkillName;
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Skill availability report fetched successfully.';
 
        COMMIT TRANSACTION GetSkillAvailReportTransaction;
 
    END TRY

    BEGIN CATCH
 
        IF @@TRANCOUNT > 0

            ROLLBACK TRANSACTION GetSkillAvailReportTransaction;
 
        SET @ResultCode = 4;

        SET @ResultMessage = CONCAT('Failed: ', ERROR_MESSAGE());
 
    END CATCH

END;

GO
 
 
DECLARE @Code INT, @Msg NVARCHAR(400);
 
EXEC sp_GetSkillAvailReport

    @ResultCode = @Code OUTPUT,

    @ResultMessage = @Msg OUTPUT;
 
SELECT @Code AS ResultCode, @Msg AS ResultMessage;

 
 
 
 -----------------------------------
DECLARE 
    @ResultCode INT,
    @ResultMessage NVARCHAR(400);

EXEC sp_GetProjectUtilizeReport
    @ResultCode = @ResultCode OUTPUT,
    @ResultMessage = @ResultMessage OUTPUT;
 
SELECT @ResultCode AS ResultCode, @ResultMessage AS ResultMessage;


-----------------------
DECLARE 
    @ResultCode INT,
    @ResultMessage NVARCHAR(400);

EXEC sp_GetSkillAvailReport
    @ResultCode = @ResultCode OUTPUT,
    @ResultMessage = @ResultMessage OUTPUT;

SELECT @ResultCode AS ResultCode, @ResultMessage AS ResultMessage;

------------------------

CREATE OR ALTER PROCEDURE sp_GetEmployeeAlloHistory
(
    @EmployeeID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(400) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION GetEmployeeAlloHistoryTran;
 
        -- Validate Employee
        IF NOT EXISTS (SELECT 1 FROM Employees WHERE EmployeeID = @EmployeeID)
        BEGIN
            SET @ResultCode = 1;
            SET @ResultMessage = 'Invalid EmployeeID.';
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
            RETURN;
        END
 
        -- Fetch All Allocation History
        SELECT
            A.AllocationID,
            A.EmployeeID,
            P.ProjectID,
            P.ProjectName,
            A.AllocationStartDate,
            A.AllocationEndDate,
            A.AllocationPercentage  -- 🔥 Newly added column
        FROM Allocations A
        INNER JOIN Projects P
            ON A.ProjectID = P.ProjectID
        WHERE A.EmployeeID = @EmployeeID
        ORDER BY A.AllocationStartDate;   -- earliest first
 
        SET @ResultCode = 0;
        SET @ResultMessage = 'Employee allocation history fetched successfully.';
 
        COMMIT TRANSACTION GetEmployeeAlloHistoryTran;
    END TRY
 
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
 
        SET @ResultCode = 4;
        SET @ResultMessage = CONCAT('Failed: ', ERROR_MESSAGE());
    END CATCH
END;
GO
 

---(test the sp)-------

DECLARE @RC INT, @RM NVARCHAR(400);
 
EXEC sp_GetEmployeeAlloHistory 1, @RC OUTPUT, @RM OUTPUT;
 
SELECT @RC, @RM;
 

 1 sp_GetProjectSkillMapping

DROP PROCEDURE IF EXISTS sp_GetProjectSkillMapping;
GO

CREATE PROCEDURE sp_GetProjectSkillMapping
(
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION ProjectSkillMappingTxn;

        -- Check if any project exists
        IF NOT EXISTS (SELECT 1 FROM Projects)
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'No projects found in the system';
            ROLLBACK TRANSACTION ProjectSkillMappingTxn;
            RETURN;
        END

        -- Main Output
        SELECT 
            p.ProjectID,
            p.ProjectName,
            STRING_AGG(s.SkillName, ', ') 
                WITHIN GROUP (ORDER BY s.SkillName) AS SkillsRequired
        FROM Projects p
        LEFT JOIN ProjectSkills ps ON p.ProjectID = ps.ProjectID
        LEFT JOIN Skills s ON ps.SkillID = s.SkillID
        GROUP BY p.ProjectID, p.ProjectName
        ORDER BY p.ProjectID;

        COMMIT TRANSACTION ProjectSkillMappingTxn;
        SET @ResultCode = 0;
        SET @ResultMessage = 'Project skill mapping fetched successfully';
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION ProjectSkillMappingTxn;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

-----(test to check sp)-------
DECLARE @Code INT, @Msg NVARCHAR(200);

EXEC sp_GetProjectSkillMapping 
    @ResultCode = @Code OUTPUT,
    @ResultMessage = @Msg OUTPUT;

SELECT @Code AS ResultCode, @Msg AS ResultMessage;

---------------------------------------------------------------------------------

DROP PROCEDURE IF EXISTS sp_AddSkillToEmployee;
GO

CREATE PROCEDURE sp_AddSkillToEmployee
(
    @EmployeeID INT,
    @SkillID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION AddSkillToEmployeeTxn;

        -- Validate Employee
        IF NOT EXISTS (
            SELECT 1 FROM Employees
            WHERE EmployeeID = @EmployeeID
              AND IsActive = 1
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid employee or inactive employee';
            ROLLBACK TRANSACTION AddSkillToEmployeeTxn;
            RETURN;
        END

        -- Validate Skill
        IF NOT EXISTS (
            SELECT 1 FROM Skills
            WHERE SkillID = @SkillID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid skill specified';
            ROLLBACK TRANSACTION AddSkillToEmployeeTxn;
            RETURN;
        END

        -- Prevent Duplicate Skill Assignment
        IF EXISTS (
            SELECT 1
            FROM EmployeeSkills
            WHERE EmployeeID = @EmployeeID
              AND SkillID = @SkillID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Employee already possesses this skill';
            ROLLBACK TRANSACTION AddSkillToEmployeeTxn;
            RETURN;
        END

        -- Insert mapping
        INSERT INTO EmployeeSkills (EmployeeID, SkillID)
        VALUES (@EmployeeID, @SkillID);

        COMMIT TRANSACTION AddSkillToEmployeeTxn;
        SET @ResultCode = 0;
        SET @ResultMessage = 'Skill added successfully';

    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION AddSkillToEmployeeTxn;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

-- (test to check sp)---------

DECLARE @Code INT, @Msg NVARCHAR(200);

EXEC sp_AddSkillToEmployee
    @EmployeeID = 6,
    @SkillID = 11,
    @ResultCode = @Code OUTPUT,
    @ResultMessage = @Msg OUTPUT;

SELECT @Code AS ResultCode, @Msg AS ResultMessage;

SELECT * FROM EmployeeSkills WHERE EmployeeID = 6 ORDER BY SkillID;


-------3
--sp_GetEmployeeSkills

DROP PROCEDURE IF EXISTS sp_GetEmployeeSkills;
GO

CREATE PROCEDURE sp_GetEmployeeSkills
(
    @EmployeeID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION GetEmployeeSkillsTxn;

        -- Check valid active employee
        IF NOT EXISTS (
            SELECT 1 FROM Employees
            WHERE EmployeeID = @EmployeeID
              AND IsActive = 1
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid employee or inactive employee';
            ROLLBACK TRANSACTION GetEmployeeSkillsTxn;
            RETURN;
        END

        -- Return employee and comma-separated skills
        SELECT 
            E.EmployeeID,
            E.FullName,
            Skills = COALESCE(
                (
                    SELECT STRING_AGG(S.SkillName, ', ')
                    FROM EmployeeSkills ES
                    INNER JOIN Skills S ON ES.SkillID = S.SkillID
                    WHERE ES.EmployeeID = E.EmployeeID
                ),
                'No skills assigned'
            )
        FROM Employees E
        WHERE E.EmployeeID = @EmployeeID;

        SET @ResultCode = 0;
        SET @ResultMessage = 'Employee skills fetched successfully';

        COMMIT TRANSACTION GetEmployeeSkillsTxn;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION GetEmployeeSkillsTxn;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

---(test to check query)--------

DECLARE @RC INT, @Msg NVARCHAR(200);

EXEC sp_GetEmployeeSkills
     @EmployeeID =3,
     @ResultCode = @RC OUTPUT,
     @ResultMessage = @Msg OUTPUT;

SELECT @RC AS ResultCode, @Msg AS ResultMessage;

---------------------------------------------------------------------------
--sp_AddSkillToProject

DROP PROCEDURE IF EXISTS sp_AddSkillToProject;
GO

CREATE PROCEDURE sp_AddSkillToProject
(
    @ProjectID INT,
    @SkillID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION AddSkillToProjectTxn;

        -- Validate Project
        IF NOT EXISTS (
            SELECT 1
            FROM Projects
            WHERE ProjectID = @ProjectID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid project selected';
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION AddSkillToProjectTxn;
            RETURN;
        END

        -- Validate Skill
        IF NOT EXISTS (
            SELECT 1
            FROM Skills
            WHERE SkillID = @SkillID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid skill selected';
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION AddSkillToProjectTxn;
            RETURN;
        END

        -- Prevent duplicate project-skill mapping
        IF EXISTS (
            SELECT 1
            FROM ProjectSkills
            WHERE ProjectID = @ProjectID
              AND SkillID = @SkillID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Skill already mapped to this project';
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION AddSkillToProjectTxn;
            RETURN;
        END

        -- Insert project-skill mapping
        INSERT INTO ProjectSkills (ProjectID, SkillID)
        VALUES (@ProjectID, @SkillID);

        COMMIT TRANSACTION AddSkillToProjectTxn;
        SET @ResultCode = 0;
        SET @ResultMessage = 'Skill successfully added to project';

    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION AddSkillToProjectTxn;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO


---(test to check the sp)--

DECLARE @RC INT, @Msg NVARCHAR(200);

EXEC sp_AddSkillToProject
     @ProjectID = 1,
     @SkillID = 11,
     @ResultCode = @RC OUTPUT,
     @ResultMessage = @Msg OUTPUT;

SELECT @RC AS ResultCode, @Msg AS ResultMessage;
SELECT * FROM ProjectSkills WHERE ProjectID = 1;


DROP PROCEDURE IF EXISTS sp_GetProjectSkills;
GO

CREATE PROCEDURE sp_GetProjectSkills
(
    @ProjectID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION GetProjectSkillsTxn;

        -- Validate project
        IF NOT EXISTS (
            SELECT 1 FROM Projects
            WHERE ProjectID = @ProjectID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid project: Not found';
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION GetProjectSkillsTxn;
            RETURN;
        END

        -- Fetch Project with Required Skills
        SELECT 
            P.ProjectID,
            P.ProjectName,
            SkillsRequired = COALESCE((
                SELECT STRING_AGG(S.SkillName, ', ')
                FROM ProjectSkills PS
                INNER JOIN Skills S ON PS.SkillID = S.SkillID
                WHERE PS.ProjectID = P.ProjectID
            ), 'No required skills configured')
        FROM Projects P
        WHERE P.ProjectID = @ProjectID;

        SET @ResultCode = 0;
        SET @ResultMessage = 'Project skill requirements fetched successfully';

        COMMIT TRANSACTION GetProjectSkillsTxn;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION GetProjectSkillsTxn;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

----(test to check sp)--

DECLARE @RC INT, @Msg NVARCHAR(200);

EXEC sp_GetProjectSkills
    @ProjectID = 3,
    @ResultCode = @RC OUTPUT,
    @ResultMessage = @Msg OUTPUT;

SELECT @RC AS ResultCode, @Msg AS ResultMessage;


DROP PROCEDURE IF EXISTS sp_RemoveSkillFromProject;
GO

CREATE PROCEDURE sp_RemoveSkillFromProject
(
    @ProjectID INT,
    @SkillID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION RemoveSkillTxn;

        -- Validate Project
        IF NOT EXISTS (
            SELECT 1 FROM Projects
            WHERE ProjectID = @ProjectID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid project: Project not found';
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION RemoveSkillTxn;
            RETURN;
        END

        -- Validate Skill
        IF NOT EXISTS (
            SELECT 1 FROM Skills
            WHERE SkillID = @SkillID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid skill: Skill not found';
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION RemoveSkillTxn;
            RETURN;
        END

        -- Check if mapping exists
        IF NOT EXISTS (
            SELECT 1
            FROM ProjectSkills
            WHERE ProjectID = @ProjectID
              AND SkillID = @SkillID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Skill not mapped to this project';
            IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION RemoveSkillTxn;
            RETURN;
        END

        -- Remove mapping
        DELETE FROM ProjectSkills
        WHERE ProjectID = @ProjectID
          AND SkillID = @SkillID;

        COMMIT TRANSACTION RemoveSkillTxn;
        SET @ResultCode = 0;
        SET @ResultMessage = 'Skill removed from project successfully';

    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION RemoveSkillTxn;
        SET @ResultCode = 4;
        SET @ResultMessage = ERROR_MESSAGE();
    END CATCH
END
GO

-----(query to test sp)-------

DECLARE @RC INT, @Msg NVARCHAR(200);

EXEC sp_RemoveSkillFromProject
     @ProjectID = 1,
     @SkillID = 6,  -- SQL example
     @ResultCode = @RC OUTPUT,
     @ResultMessage = @Msg OUTPUT;

SELECT @RC AS ResultCode, @Msg AS ResultMessage;
SELECT * FROM ProjectSkills WHERE ProjectID = 1;



DROP PROCEDURE IF EXISTS sp_GetAllAllocations;

GO
 
CREATE PROCEDURE sp_GetAllAllocations

(

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(200) OUTPUT

)

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION GetAllAllocationsTxn;
 
        SELECT 

            A.AllocationID,

            A.EmployeeID,

            E.FullName,

            E.Designation,

            A.ProjectID,

            P.ProjectName,

            P.ClientName,

            A.AllocationStartDate,

            A.AllocationEndDate,

            A.AllocationPercentage,

            P.ProjectStatus

        FROM Allocations A

        INNER JOIN Employees E ON A.EmployeeID = E.EmployeeID

        INNER JOIN Projects P ON A.ProjectID = P.ProjectID

        ORDER BY A.AllocationID DESC;
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'All allocations fetched successfully';
 
        COMMIT TRANSACTION GetAllAllocationsTxn;

    END TRY

    BEGIN CATCH

        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION GetAllAllocationsTxn;

        SET @ResultCode = 4;

        SET @ResultMessage = ERROR_MESSAGE();

    END CATCH

END

GO
 
-------(test to check sp)------
 
DECLARE @RC INT, @Msg NVARCHAR(200);
 
EXEC sp_GetAllAllocations 

     @ResultCode = @RC OUTPUT,

     @ResultMessage = @Msg OUTPUT;
 
SELECT @RC AS ResultCode, @Msg AS ResultMessage;
 ----------------------------------------------------------------

 CREATE OR ALTER PROCEDURE sp_GetEmployeeAlloHistory
 
    @EmployeeID INT,
 
    @ResultCode INT OUTPUT,
 
    @ResultMessage NVARCHAR(400) OUTPUT
 
AS
 
BEGIN
 
    BEGIN TRY
 
        BEGIN TRANSACTION GetEmployeeAlloHistoryTran;
        -- Validate Employee
 
        IF NOT EXISTS (SELECT 1 FROM Employees WHERE EmployeeID = @EmployeeID)
 
        BEGIN
 
            SET @ResultCode = 1;
 
            SET @ResultMessage = 'Invalid EmployeeID.';
 
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
 
            RETURN;
 
        END
        -- Fetch All Allocation History
 
        SELECT
 
            A.AllocationID,
 
            A.EmployeeID,
 
            P.ProjectID,
 
            P.ProjectName,
 
            A.AllocationStartDate,
 
            A.AllocationEndDate,
           
            A.AllocationPercentage  -- 🔥 Newly added column

 
 
        FROM Allocations A
 
        INNER JOIN Projects P
 
            ON A.ProjectID = P.ProjectID
 
        WHERE A.EmployeeID = @EmployeeID
 
        ORDER BY A.AllocationStartDate; -- earliest first
        SET @ResultCode = 0;
 
        SET @ResultMessage = 'Employee allocation history fetched successfully.';
        COMMIT TRANSACTION GetEmployeeAlloHistoryTran;
    END TRY
 
    BEGIN CATCH
        IF @@TRANCOUNT > 0
 
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
        SET @ResultCode = 4;
 
        SET @ResultMessage = CONCAT('Failed: ', ERROR_MESSAGE());
    END CATCH
 
END;
 
GO
---(test the sp)-------
DECLARE @RC INT, @RM NVARCHAR(400);
 
EXEC sp_GetEmployeeAlloHistory 1, @RC OUTPUT, @RM OUTPUT;
 
SELECT @RC, @RM;

----------------------------------------------------------------------------------------------------

DROP PROCEDURE IF EXISTS sp_GetRelevantEmployeesForProject;

GO
 
CREATE PROCEDURE sp_GetRelevantEmployeesForProject

(

    @ProjectID INT,

    @ResultCode INT OUTPUT,

    @ResultMessage NVARCHAR(200) OUTPUT

)

AS

BEGIN

    BEGIN TRY

        BEGIN TRANSACTION;
 
        DECLARE @ProjectStartDate DATE;

        DECLARE @TotalProjectSkills INT;
 
        -- Validate Project and Get Start Date

        SELECT @ProjectStartDate = StartDate

        FROM Projects

        WHERE ProjectID = @ProjectID AND ProjectStatus = 'Active';
 
        IF @ProjectStartDate IS NULL

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Invalid or inactive project';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        -- Count Required Skills

        SELECT @TotalProjectSkills = COUNT(*)

        FROM ProjectSkills

        WHERE ProjectID = @ProjectID;
 
        IF @TotalProjectSkills = 0

        BEGIN

            SET @ResultCode = 4;

            SET @ResultMessage = 'Project has no required skills';

            ROLLBACK TRANSACTION;

            RETURN;

        END
 
        -------------------------------------------

        -- MAIN RESULT QUERY

        -------------------------------------------

        SELECT 

            E.EmployeeID,

            E.FullName,

            E.Designation,

            E.ExperienceInYears,

            E.ExperienceInMonths,
 
            COUNT(ES.SkillID) AS MatchedSkillCount,
 
            CAST((COUNT(ES.SkillID) * 100.0) / @TotalProjectSkills AS DECIMAL(5,2)) AS SkillMatchPercentage,
 
            STRING_AGG(S.SkillName, ', ') AS MatchingSkills,
 
            CASE 

                WHEN EXISTS (

                    SELECT 1 FROM Allocations A

                    WHERE A.EmployeeID = E.EmployeeID

                      AND A.AllocationEndDate >= @ProjectStartDate

                ) 

                THEN 'Can be available'     -- Busy now but free before/near start date

                ELSE 'Bench'                -- Already free

            END AS AvailabilityStatus
 
        FROM Employees E

        INNER JOIN EmployeeSkills ES ON ES.EmployeeID = E.EmployeeID

        INNER JOIN Skills S ON S.SkillID = ES.SkillID

        INNER JOIN ProjectSkills PS ON PS.SkillID = ES.SkillID

            AND PS.ProjectID = @ProjectID

        WHERE 

            E.IsActive = 1

        GROUP BY 

            E.EmployeeID, E.FullName, E.Designation,

            E.ExperienceInYears, E.ExperienceInMonths
 
        HAVING COUNT(ES.SkillID) > 0
 
        ORDER BY 

            -- Bench First, Then Can be available

            CASE 

                WHEN EXISTS (

                    SELECT 1 FROM Allocations A

                    WHERE A.EmployeeID = E.EmployeeID

                      AND A.AllocationEndDate >= @ProjectStartDate

                ) THEN 2 ELSE 1 END,

            SkillMatchPercentage DESC,

            E.ExperienceInYears DESC,

            E.ExperienceInMonths DESC;
 
        SET @ResultCode = 0;

        SET @ResultMessage = 'Relevant employee list generated successfully';
 
        COMMIT TRANSACTION;

    END TRY

    BEGIN CATCH

        ROLLBACK TRANSACTION;

        SET @ResultCode = 4;

        SET @ResultMessage = ERROR_MESSAGE();

    END CATCH

END

GO
 
 
---------(testing the sp)----------
 
DECLARE @Code INT, @Msg NVARCHAR(200);
 
EXEC sp_GetRelevantEmployeesForProject

    @ProjectID = 3,

    @ResultCode = @Code OUTPUT,

    @ResultMessage = @Msg OUTPUT;
 
SELECT @Code AS ResultCode, @Msg AS ResultMessage
 
 -----------------

 UPDATE Allocations

SET AllocationEndDate = '2026-02-01'

WHERE EmployeeID IN (3, 8, 12)

AND AllocationEndDate < '2026-02-01';



--------------

select * from Employees
 

 
ALTER TABLE Projects
DROP CONSTRAINT CK_Projects_Status;

ALTER TABLE Projects
DROP CONSTRAINT CK_Projects_Status;

ALTER TABLE Projects
ADD CONSTRAINT CK_Projects_Status
CHECK (ProjectStatus IN ('Active', 'Inactive', 'Completed', 'OnHold','NotStarted'));


DELETE FROM Projects
WHERE ProjectID IN (
    SELECT ProjectID
    FROM Projects
    ORDER BY ProjectID DESC
    OFFSET 0 ROWS FETCH NEXT 1 ROWS ONLY
);

-- Preview
SELECT TOP (2) *
FROM dbo.Allocations
ORDER BY AllocationID DESC;

-- Delete
DELETE FROM dbo.Allocations
WHERE AllocationID IN (
    SELECT TOP (2) AllocationID
    FROM dbo.Allocations
    ORDER BY AllocationID DESC
);


select * from Allocations


CREATE OR ALTER PROCEDURE SoftDeleteProject
(
    @ProjectID INT,
    @StatusCode INT OUTPUT,
    @StatusMessage NVARCHAR(400) OUTPUT
)
AS
BEGIN
    SET NOCOUNT ON;
 
    BEGIN TRY
        BEGIN TRANSACTION;
 
        IF NOT EXISTS (SELECT 1 FROM Projects WHERE ProjectID = @ProjectID)
        BEGIN
            SET @StatusCode = 4;
            SET @StatusMessage = 'Project not found';
            ROLLBACK;
            RETURN;
        END
 
        IF EXISTS (SELECT 1 FROM Projects WHERE ProjectID = @ProjectID AND ProjectStatus = 'Inactive')
        BEGIN
            SET @StatusCode = 4;
            SET @StatusMessage = 'Project already inactive';
            ROLLBACK;
            RETURN;
        END
 
        UPDATE Projects
        SET ProjectStatus = 'Inactive'
        WHERE ProjectID = @ProjectID;
 
        DECLARE @Today DATE = CAST(GETDATE() AS DATE);
 
        -- Get a valid working day before today
        DECLARE @EndToYesterday DATE =
        (
            SELECT MAX(HolidayFreeDay)
            FROM (
                SELECT DATEADD(DAY, -v.number, @Today) AS HolidayFreeDay
                FROM master..spt_values v
                WHERE v.type = 'P' AND v.number BETWEEN 1 AND 10
            ) AS Days
            WHERE DATENAME(WEEKDAY, HolidayFreeDay) NOT IN ('Saturday', 'Sunday')
              AND HolidayFreeDay NOT IN (SELECT HolidayDate FROM Holidays)
        );
 
        -- End active allocations safely
        UPDATE A
        SET A.AllocationEndDate =
            CASE 
                WHEN A.AllocationStartDate >= @Today
                     THEN DATEADD(DAY, 1, A.AllocationStartDate)
                ELSE @EndToYesterday
            END
        FROM Allocations A
        WHERE A.ProjectID = @ProjectID
          AND (A.AllocationEndDate IS NULL OR A.AllocationEndDate >= @Today);
 
        SET @StatusCode = 0;
        SET @StatusMessage = 'Soft delete successful – employees moved to bench!';
        COMMIT;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK;
        SET @StatusCode = 4;
        SET @StatusMessage = ERROR_MESSAGE();
    END CATCH
END
GO

DECLARE 
    @StatusCode INT,
    @StatusMessage NVARCHAR(400);
 
EXEC SoftDeleteProject
    @ProjectID = 10,                 -- 🔁 Change the ProjectID to test other projects
    @StatusCode = @StatusCode OUTPUT,
    @StatusMessage = @StatusMessage OUTPUT;
 
SELECT 
    @StatusCode AS StatusCode,
    @StatusMessage AS StatusMessage;



















    CREATE OR ALTER PROCEDURE sp_GetEmployeeAlloHistory
(
    @EmployeeID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(400) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION GetEmployeeAlloHistoryTran;
 
        -- Validate Employee
        IF NOT EXISTS (SELECT 1 FROM Employees WHERE EmployeeID = @EmployeeID)
        BEGIN
            SET @ResultCode = 1;
            SET @ResultMessage = 'Invalid EmployeeID.';
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
            RETURN;
        END
 
        -- Fetch All Allocation History
        SELECT
            A.AllocationID,
            A.EmployeeID,
            P.ProjectID,
            P.ProjectName,
            A.AllocationStartDate,
            A.AllocationEndDate,
            A.AllocationPercentage  -- 🔥 Newly added column
        FROM Allocations A
        INNER JOIN Projects P
            ON A.ProjectID = P.ProjectID
        WHERE A.EmployeeID = @EmployeeID
        ORDER BY A.AllocationStartDate;   -- earliest first
 
        SET @ResultCode = 0;
        SET @ResultMessage = 'Employee allocation history fetched successfully.';
 
        COMMIT TRANSACTION GetEmployeeAlloHistoryTran;
    END TRY
 
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
 
        SET @ResultCode = 4;
        SET @ResultMessage = CONCAT('Failed: ', ERROR_MESSAGE());
    END CATCH
END;
GO
 
 
---(test the sp)-------
 
DECLARE @RC INT, @RM NVARCHAR(400);
EXEC sp_GetEmployeeAlloHistory 1, @RC OUTPUT, @RM OUTPUT;
SELECT @RC, @RM;


select * from EmployeeSkills
select * from Employees
SELECT * FROM Projects

DECLARE @Code INT, @Msg NVARCHAR(400);

EXEC sp_UpdateProject

    @ProjectID = 6,

    @ProjectStatus = 'NotStarted',

    @StatusCode = @Code OUTPUT,

    @StatusMessage = @Msg OUTPUT;
 
SELECT @Code AS StatusCode, @Msg AS StatusMessage;
 
 update Projects

set ProjectStatus = 'NotStarted'

where ProjectID = 1;
 

 ----------------

 -- Drop the procedure if it already exists
DROP PROCEDURE IF EXISTS dbo.sp_GetEmployeeAlloHistory;
GO
 
-- Recreate the procedure
CREATE PROCEDURE dbo.sp_GetEmployeeAlloHistory
(
    @EmployeeID INT,
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(400) OUTPUT
)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION GetEmployeeAlloHistoryTran;
 
        -- Validate Employee
        IF NOT EXISTS (SELECT 1 FROM dbo.Employees WHERE EmployeeID = @EmployeeID)
        BEGIN
            SET @ResultCode = 1;
            SET @ResultMessage = N'Invalid EmployeeID.';
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
            RETURN;
        END
 
        -- Fetch All Allocation History
        SELECT
            A.AllocationID,
            A.EmployeeID,
            P.ProjectID,
            P.ProjectName,
            A.AllocationStartDate,
            A.AllocationEndDate,
            A.AllocationPercentage  -- 🔥 Newly added column
        FROM dbo.Allocations AS A
        INNER JOIN dbo.Projects AS P
            ON A.ProjectID = P.ProjectID
        WHERE A.EmployeeID = @EmployeeID
        ORDER BY A.AllocationStartDate;   -- earliest first
 
        SET @ResultCode = 0;
        SET @ResultMessage = N'Employee allocation history fetched successfully.';
 
        COMMIT TRANSACTION GetEmployeeAlloHistoryTran;
    END TRY
 
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION GetEmployeeAlloHistoryTran;
 
        SET @ResultCode = 4;
        SET @ResultMessage = CONCAT(N'Failed: ', ERROR_MESSAGE());
    END CATCH
END;
 

 -----(test)--

 DECLARE @RC INT, @RM NVARCHAR(400);
EXEC sp_GetEmployeeAlloHistory 1, @RC OUTPUT, @RM OUTPUT;
SELECT @RC, @RM;



CREATE OR ALTER PROCEDURE sp_RemoveEmployeeSkill
(
    @EmployeeID INT,
    @SkillID INT = NULL,                 -- Option 1: remove by SkillID
    @SkillName NVARCHAR(200) = NULL,     -- Option 2: remove by SkillName
    @ResultCode INT OUTPUT,
    @ResultMessage NVARCHAR(200) OUTPUT
)
AS
BEGIN
    SET NOCOUNT ON;

    BEGIN TRY
        BEGIN TRANSACTION RemoveEmployeeSkillTxn;

        /* Validate active employee */
        IF NOT EXISTS (
            SELECT 1
            FROM Employees
            WHERE EmployeeID = @EmployeeID
              AND IsActive = 1
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Invalid employee or inactive employee';
            ROLLBACK TRANSACTION RemoveEmployeeSkillTxn;
            RETURN;
        END

        /* Require either SkillID or SkillName */
        IF (@SkillID IS NULL AND (@SkillName IS NULL OR LTRIM(RTRIM(@SkillName)) = ''))
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Provide either SkillID or SkillName';
            ROLLBACK TRANSACTION RemoveEmployeeSkillTxn;
            RETURN;
        END

        /* Resolve SkillID from SkillName if needed */
        DECLARE @ResolvedSkillID INT;

        IF @SkillID IS NOT NULL
        BEGIN
            SET @ResolvedSkillID = @SkillID;
        END
        ELSE
        BEGIN
            SELECT @ResolvedSkillID = S.SkillID
            FROM Skills S
            WHERE S.SkillName = @SkillName;

            IF @ResolvedSkillID IS NULL
            BEGIN
                SET @ResultCode = 4;
                SET @ResultMessage = 'Skill not found';
                ROLLBACK TRANSACTION RemoveEmployeeSkillTxn;
                RETURN;
            END
        END

        /* Ensure mapping exists */
        IF NOT EXISTS (
            SELECT 1
            FROM EmployeeSkills ES
            WHERE ES.EmployeeID = @EmployeeID
              AND ES.SkillID = @ResolvedSkillID
        )
        BEGIN
            SET @ResultCode = 4;
            SET @ResultMessage = 'Employee does not have this skill';
            ROLLBACK TRANSACTION RemoveEmployeeSkillTxn;
            RETURN;
        END

        /* Remove the skill mapping */
        DELETE ES
        FROM EmployeeSkills ES
        WHERE ES.EmployeeID = @EmployeeID
          AND ES.SkillID = @ResolvedSkillID;

        /* Optionally return the employee and remaining comma-separated skills */
        SELECT 
            E.EmployeeID,
            E.FullName,
            Skills = COALESCE(
                (
                    SELECT STRING_AGG(S.SkillName, ', ')
                    FROM EmployeeSkills ES2
                    INNER JOIN Skills S ON ES2.SkillID = S.SkillID
                    WHERE ES2.EmployeeID = E.EmployeeID
                ),
                'No skills assigned'
            )
        FROM Employees E
        WHERE E.EmployeeID = @EmployeeID;

        SET @ResultCode = 0;
        SET @ResultMessage = 'Skill removed successfully';

        COMMIT TRANSACTION RemoveEmployeeSkillTxn;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0
            ROLLBACK TRANSACTION RemoveEmployeeSkillTxn;

        SET @ResultCode = 4;
        SET @ResultMessage = CONCAT('Remove failed: ', ERROR_MESSAGE());
    END CATCH
END



DECLARE @Code INT, @Msg NVARCHAR(200);
EXEC sp_RemoveEmployeeSkill
     @EmployeeID = 1,
     @SkillID = 24,
     @ResultCode = @Code OUTPUT,
     @ResultMessage = @Msg OUTPUT;
SELECT @Code AS ResultCode, @Msg AS ResultMessage;


select * from skills

update Skills
set IsActive = 1
where SkillID = 22