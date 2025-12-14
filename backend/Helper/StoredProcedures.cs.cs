namespace finalproject.Helper
{
    public static class StoredProcedures
    {
        // ================= EMPLOYEE =================
        public const string CreateEmployee = "sp_CreateEmployee";
        public const string UpdateEmployee = "sp_UpdateEmployee";
        public const string DeleteEmployee = "sp_DeleteEmployee";
        public const string GetAllEmployees = "sp_GetAllEmployees";
        public const string GetEmployeeByID = "sp_GetEmployeeByID";

        // ================= PROJECT =================
        public const string AddProject = "sp_AddProject";
        public const string UpdateProject = "sp_UpdateProject";
        public const string DeleteProject = "SoftDeleteProject";
        public const string GetAllProjects = "sp_GetAllProjects";
        public const string GetProjectById = "sp_GetProjectById";

        // ================= SKILL =================
        public const string AddSkill = "sp_AddSkill";
        public const string UpdateSkill = "sp_UpdateSkill";
        public const string DeleteSkill = "sp_DeleteSkill";
        public const string GetAllSkills = "sp_GetAllSkills";

        // ================= EMPLOYEE SKILLS =================
        public const string AddSkillToEmployee = "sp_AddSkillToEmployee";
        public const string GetEmployeeSkills = "sp_GetEmployeeSkills";
        public const string RemoveEmployeeSkills = "sp_RemoveEmployeeSkill";

        // ================= PROJECT SKILLS =================
        public const string AddSkillToProject = "sp_AddSkillToProject";
        public const string RemoveSkillFromProject = "sp_RemoveSkillFromProject";
        public const string GetProjectSkills = "sp_GetProjectSkills";
        public const string GetProjectSkillMapping = "sp_GetProjectSkillMapping";

        // ================= ALLOCATION =================
        public const string AllocateEmployee = "sp_AllocateEmployee";
        public const string EndAllocation = "sp_EndAllocation";
        public const string GetAllAllocations = "sp_GetAllAllocations";

        // ================= BENCH =================
        public const string GetBenchEmployeesList = "sp_GetBenchEmployeesList";
        public const string GetBenchPercentage = "sp_GetBenchPercentage";
        public const string GetBenchSkills = "sp_GetBenchSkills";
        public const string GetRelevantEmployeesForProject = "sp_GetRelevantEmployeesForProject";

        // ================= REPORTS =================
        public const string GetEmployeeAllocHistory = "sp_GetEmployeeAlloHistory";
        public const string GetProjectUtilReport = "sp_GetProjectUtilizeReport";
        public const string GetSkillAvailabilityReport = "sp_GetSkillAvailReport";
    }
}
