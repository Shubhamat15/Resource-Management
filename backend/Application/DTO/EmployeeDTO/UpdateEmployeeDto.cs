using System;
using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.EmployeeDTO
{
    public class UpdateEmployeeDto
    {
        [Required(ErrorMessage = "EmployeeID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "EmployeeID must be a positive number.")]
        public int EmployeeID { get; set; }

        [StringLength(200, ErrorMessage = "Full name cannot exceed 200 characters.")]
        public string? FullName { get; set; }

        [EmailAddress(ErrorMessage = "Invalid email format.")]
        public string? Email { get; set; }

        [RegularExpression(@"^[0-9]{10}$",
            ErrorMessage = "Phone number must be 10 digits.")]
        public string? Phone { get; set; }

        [RegularExpression("^[MFOmfo]$",
            ErrorMessage = "Gender must be 'M', 'F', or 'O'.")]
        public char? Gender { get; set; }

        [DataType(DataType.Date)]
        public DateTime? DateOfJoining { get; set; }

        [StringLength(100, ErrorMessage = "Designation cannot exceed 100 characters.")]
        public string? Designation { get; set; }

        [Range(0, 50, ErrorMessage = "Experience years must be between 0 and 50.")]
        public int? ExperienceInYears { get; set; }

        [Range(0, 11, ErrorMessage = "Experience months must be between 0 and 11.")]
        public int? ExperienceInMonths { get; set; }

        public bool? IsActive { get; set; }
    }
}
