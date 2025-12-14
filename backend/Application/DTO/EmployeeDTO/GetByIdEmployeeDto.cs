namespace finalproject.Application.DTO.EmployeeDTO
{
    public class GetEmployeeByIdDto
    {
        public int EmployeeID { get; set; }
        public string FullName { get; set; }
        public string Email { get; set; }
        public string Phone { get; set; }
        public string Gender { get; set; }
        public DateTime DateOfJoining { get; set; }
        public string Designation { get; set; }
        public int ExperienceInYears { get; set; }
        public int ExperienceInMonths { get; set; }
        public bool IsActive { get; set; }
    }
}
