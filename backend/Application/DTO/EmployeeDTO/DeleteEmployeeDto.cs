using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.EmployeeDTO
{
    public class DeleteEmployeeDto
    {
        [Required(ErrorMessage = "EmployeeID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "EmployeeID must be a positive number.")]
        public int EmployeeID { get; set; }
    }
}
