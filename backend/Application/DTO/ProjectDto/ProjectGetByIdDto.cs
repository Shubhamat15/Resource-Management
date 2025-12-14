namespace finalproject.Application.DTO.ProjectDto
{
    public class ProjectGetByIdDto
    {
        public int ProjectID { get; set; }
        public string? ProjectName { get; set; }
        public string? ClientName { get; set; }
        public int Capacity { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string? ProjectStatus { get; set; } = "Active";
    }
}
