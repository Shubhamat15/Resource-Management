using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.ProjectDto
{
    public class ProjectDeleteDto
    {
        [Required(ErrorMessage = "ProjectId is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "ProjectId must be a positive number.")]
        public int ProjectId { get; set; }
    }
}
