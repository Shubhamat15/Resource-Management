using System;
using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.EmployeeDTO
{
    public class CreateEmployeeDto
    {
        [Required(ErrorMessage = "Full name is required.")]
        [StringLength(200, ErrorMessage = "Full name cannot exceed 200 characters.")]
        public string FullName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Invalid email address.")]
        public string Email { get; set; } = string.Empty;

        [Phone(ErrorMessage = "Invalid phone number format.")]
        [RegularExpression(@"^[0-9]{10}$",
            ErrorMessage = "Phone number must be 10 digits.")]
        public string? Phone { get; set; }

        [Required(ErrorMessage = "Gender is required.")]
        [RegularExpression("^[MFOmfo]$", ErrorMessage = "Gender must be 'M', 'F', or 'O' (others).")]
        public char Gender { get; set; }   // M, F, O

        [DataType(DataType.Date, ErrorMessage = "Invalid date format.")]
        public DateTime? DateOfJoining { get; set; } // Optional; SP uses GETDATE() if null

        [Required(ErrorMessage = "Designation is required.")]
        [StringLength(100, ErrorMessage = "Designation cannot exceed 100 characters.")]
        public string Designation { get; set; } = string.Empty;

        [Range(0, 50, ErrorMessage = "Experience years must be between 0 and 50.")]
        public int ExperienceInYears { get; set; }

        [Range(0, 11, ErrorMessage = "Experience months must be between 0 and 11.")]
        public int ExperienceInMonths { get; set; } = 0;

        public bool IsActive { get; set; } = true;
    }
}
