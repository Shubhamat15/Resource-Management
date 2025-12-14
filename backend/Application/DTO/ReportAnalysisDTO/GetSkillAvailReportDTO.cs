namespace finalproject.Application.DTO.ReportAnalysisDTO
{
    public class GetSkillAvailReportDTO
    {
        public int SkillID { get; set; }
        public string SkillName { get; set; }
        public int TotalEmployees { get; set; }
        public int AvailableEmployees { get; set; }
        public int AllocatedEmployees { get; set; }
    }
}
