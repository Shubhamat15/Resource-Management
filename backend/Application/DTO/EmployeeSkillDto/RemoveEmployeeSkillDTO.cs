using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.EmployeeSkillDto
{
    public class RemoveEmployeeSkillDTO
    {
        [Required(ErrorMessage = "EmployeeID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "EmployeeID must be a positive number.")]
        public int EmployeeID { get; set; }

        [Required(ErrorMessage = "SkillID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "SkillID must be a positive number.")]
        public int SkillID { get; set; }
    }
}
