namespace finalproject.Domian.Entities

{
    public class Allocation
    {
        public int AllocationID { get; set; }
        public int EmployeeID { get; set; }
        public int ProjectID { get; set; }
        public DateTime AllocationStartDate { get; set; }
        public DateTime? AllocationEndDate { get; set; }
        public decimal AllocationPercentage { get; set; }

        // Navigation
        public Employee? Employee { get; set; }
        public Project? Project { get; set; }
    }
}
