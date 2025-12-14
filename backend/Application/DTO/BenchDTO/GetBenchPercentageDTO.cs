namespace finalproject.Application.DTO.BenchDTO
{
    public class GetBenchPercentageDTO
    {
        public int TotalActiveEmployees { get; set; }
        public int BenchEmployees { get; set; }
        public decimal BenchPercentage { get; set; }  // decimal(5,2) from SP
    }
}
