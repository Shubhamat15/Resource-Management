namespace finalproject.Application.DTO.EmployeeDTO
{
    public class GetAllEmployeeDto
    {
        public int EmployeeID { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string? Phone { get; set; }
        public char Gender { get; set; }
        public DateTime DateOfJoining { get; set; }
        public string Designation { get; set; } = string.Empty;
        public int ExperienceInYears { get; set; }
        public int ExperienceInMonths { get; set; }
        public bool IsActive { get; set; }
    }
}
