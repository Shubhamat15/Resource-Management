namespace finalproject.Application.DTO.ProjectDTO
{
    public class GetProjectSkillsDto
    {
        public int ProjectID { get; set; }
        public string ProjectName { get; set; } = string.Empty;
        public string SkillsRequired { get; set; } = string.Empty; // CSV
    }
}
