using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.ReportAnalysisDTO
{
    public class GetEmployeeAlloHistoryDTO
    {
        public int AllocationID { get; set; }
        public int EmployeeID { get; set; }
        public int ProjectID { get; set; }
        public string ProjectName { get; set; }
        public DateTime AllocationStartDate { get; set; }
        public DateTime? AllocationEndDate { get; set; }

        [Range(0, 100, ErrorMessage = "Allocation percentage must be between 0 and 100.")]
        public decimal AllocationPercentage { get; set; }
    }
}
