using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.SkillsDto
{
    public class DeleteSkillDto 
              
    {
        [Required(ErrorMessage = "SkillID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "SkillID must be a positive number.")]
        public int SkillID { get; set; }


    }
}
