namespace finalproject.Application.DTO.BenchDTO
{
    public class GetBenchEmployeesListDTO
    {

    public int EmployeeID { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string? Designation { get; set; }
    public int ExperienceYears { get; set; }
    public int ExperienceMonths { get; set; }
    }
}
