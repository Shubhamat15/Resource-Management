namespace finalproject.Application.DTO.ReportAnalysisDTO
{
    public class GetProjectUtilizeReportDTO
    {
            public int ProjectID { get; set; }
            public string ProjectName { get; set; }
            public string ClientName { get; set; }
            public int Capacity { get; set; }
            public int AssignedCount { get; set; }
            public int AvailableSlots { get; set; }

    }
}
