namespace finalproject.Application.DTO.BenchDTO
{
    public class GetBenchSkillsDTO
    {
        public int EmployeeID { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Skills { get; set; } = string.Empty; // CSV aggregated from SP (or "No Skills")
    }
}
