using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.ProjectDTO
{
    public class AddSkillToProjectDto
    {
        [Required(ErrorMessage = "ProjectID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "ProjectID must be a positive number.")]
        public int ProjectID { get; set; }

        [Required(ErrorMessage = "SkillID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "SkillID must be a positive number.")]
        public int SkillID { get; set; }
    }
}
