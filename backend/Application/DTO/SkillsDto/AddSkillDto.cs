using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.SkillsDto
{
    public class AddSkillDto
    {
        [Required(ErrorMessage = "Skill name is required")]
        [MaxLength(100, ErrorMessage = "Skill name cannot exceed 100 characters")]
        public string SkillName { get; set; } = string.Empty;

        [MaxLength(250, ErrorMessage = "Description cannot exceed 250 characters")]
        public string? Description { get; set; }

        public bool IsActive { get; set; } = true;
    }
    
}
