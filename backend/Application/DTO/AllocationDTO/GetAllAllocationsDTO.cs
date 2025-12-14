namespace finalproject.Application.DTO.AllocationDTO
{
    public class GetAllAllocationsDTO
    {
        public int AllocationID { get; set; }
        public int EmployeeID { get; set; }
        public string FullName { get; set; }
        public string Designation { get; set; }
        public int ProjectID { get; set; }
        public string ProjectName { get; set; }
        public string ClientName { get; set; }
        public DateTime AllocationStartDate { get; set; }
        public DateTime AllocationEndDate { get; set; }
        public int AllocationPercentage { get; set; }
        public string ProjectStatus { get; set; }

    }
}
