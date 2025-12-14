-- Migration: Normalize incoming ProjectStatus values in stored procedures (Option A)
-- Purpose: Normalize legacy/alias values (e.g., 'OnHold', 'InActive', different casing) to
-- the canonical DB values: 'Active', 'Inactive', 'Completed'. This prevents CHECK constraint
-- violations and keeps data canonical without changing the DB schema.
--
-- HOW TO USE:
-- 1. BACKUP your database (recommended) before running changes in staging/production.
-- 2. Open the existing stored procedure (e.g., sp_UpdateProject and sp_CreateProject) in your
--    SQL editor. Find the point after the parameter declarations and after any "SET NOCOUNT ON;" line.
-- 3. Insert the normalization block shown below near the top of the proc, before any validation
--    or the code that writes ProjectStatus to the table.
-- 4. Test the flow by calling the proc or via your API endpoints in staging.
-- 5. If everything passes, deploy the same change to production per normal release process.

/* --------- Normalization snippet to INSERT into your stored proc(s) --------- */
-- Place this after parameter declarations and after SET NOCOUNT ON;
IF @projectStatus IS NOT NULL
BEGIN
    SET @projectStatus = LTRIM(RTRIM(@projectStatus));

    -- Normalize common legacy values to canonical DB values
    IF LOWER(@projectStatus) IN ('onhold', 'on hold', 'on_hold', 'on-hold')
        SET @projectStatus = 'Inactive';
    ELSE IF LOWER(@projectStatus) IN ('inactive', 'in-active', 'in_active')
        SET @projectStatus = 'Inactive';
    ELSE IF LOWER(@projectStatus) IN ('completed', 'complete')
        SET @projectStatus = 'Completed';
    ELSE IF LOWER(@projectStatus) IN ('active')
        SET @projectStatus = 'Active';
    -- else leave as-is (it may already be a canonical value)
END

/* --------------------------------------------------------------------------- */

-- Example: simple test calls (adjust parameter names to match your proc signatures)
-- -- Test update (replace parameter names with your actual proc signature):
-- EXEC dbo.sp_UpdateProject
--     @projectID = 123,
--     @projectName = 'Migration Test',
--     @clientName = 'UnitTest',
--     @capacity = 3,
--     @startDate = '2025-12-01',
--     @endDate = '2025-12-15',
--     @projectStatus = 'OnHold';  -- this will be normalized to 'Inactive'

-- Verification queries (after running a few tests):
-- SELECT TOP 10 * FROM dbo.Projects WHERE projectName LIKE 'Migration Test%';
-- SELECT DISTINCT ProjectStatus FROM dbo.Projects;

-- Rollback note: this change is non-destructive. If you need to revert, remove the
-- inserted normalization block and re-deploy the stored procedure. Existing rows are unaffected
-- (unless you also run a separate data-normalization UPDATE script).

-- Optional: If you want to proactively normalize existing data to canonical values, run:
-- BEGIN TRANSACTION;
-- UPDATE dbo.Projects
-- SET ProjectStatus = 'Inactive'
-- WHERE LOWER(LTRIM(RTRIM(ProjectStatus))) IN ('onhold','on hold','on_hold','on-hold','in-active','in_active');
--
-- UPDATE dbo.Projects
-- SET ProjectStatus = 'Completed'
-- WHERE LOWER(LTRIM(RTRIM(ProjectStatus))) IN ('completed','complete');
--
-- SELECT DISTINCT ProjectStatus FROM dbo.Projects;
-- COMMIT TRANSACTION;

-- End of migration file
