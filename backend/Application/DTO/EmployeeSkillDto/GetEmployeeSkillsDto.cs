namespace finalproject.Application.DTO.EmployeeSkillDTO
{
    public class GetEmployeeSkillsDto
    {
        public int EmployeeID { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Skills { get; set; } = string.Empty;
    }
}
