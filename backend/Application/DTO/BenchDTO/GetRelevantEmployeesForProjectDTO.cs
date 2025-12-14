namespace finalproject.Application.DTO.BenchDTO
{
    public class GetRelevantEmployeesForProjectDto
    {
        public int EmployeeID { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string? Designation { get; set; }
        public int ExperienceInYears { get; set; }
        public int ExperienceInMonths { get; set; }

        public int MatchedSkillCount { get; set; }
        public decimal SkillMatchPercentage { get; set; }  // decimal(5,2)
        public string MatchingSkills { get; set; } = string.Empty; // CSV
        public string AvailabilityStatus { get; set; } = string.Empty; // 'Available' / 'Available Soon'
    }

    public class GetRelevantEmployeesForProjectRequestDto
    {
        public int ProjectID { get; set; }
    }
}
