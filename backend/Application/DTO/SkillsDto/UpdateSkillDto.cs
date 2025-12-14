using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.SkillsDto
{
    public class UpdateSkillDto
    {
        [Required(ErrorMessage = "SkillId is required.")]
        public int SkillId { get; set; }

        public string? SkillName { get; set; }     // optional
        public string? Description { get; set; }   // optional
        public bool? IsActive { get; set; }   // optional

        // public bool? IsActive { get; set; }     // optional (uncomment if needed)
    }
}
