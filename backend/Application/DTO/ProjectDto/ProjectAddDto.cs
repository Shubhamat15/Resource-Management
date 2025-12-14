using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.ProjectDto
{
    public class ProjectAddDto : IValidatableObject
    {
        [Required(ErrorMessage = "Project name is required.")]
        [StringLength(200, ErrorMessage = "Project name cannot exceed 200 characters.")]
        public string ProjectName { get; set; } = string.Empty;

        [StringLength(200, ErrorMessage = "Client name cannot exceed 200 characters.")]
        public string? ClientName { get; set; }

        [Required(ErrorMessage = "Capacity is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "Capacity must be at least 1.")]
        public int Capacity { get; set; }

        [Required(ErrorMessage = "Start date is required.")]
        [DataType(DataType.Date)]
        public DateTime StartDate { get; set; }

        [Required(ErrorMessage = "End date is required.")]
        [DataType(DataType.Date)]
        public DateTime EndDate { get; set; }

        // Allowed: Active, Completed, OnHold (or null → default Active)
        [RegularExpression("^(Active|Completed|OnHold)$",
            ErrorMessage = "Project status must be 'Active', 'Completed', or 'OnHold'.")]
        public string? ProjectStatus { get; set; } = "Active";


        // 🔍 Cross-validation for StartDate < EndDate
        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            if (EndDate < StartDate)
            {
                yield return new ValidationResult(
                    "End date cannot be earlier than start date.",
                    new[] { nameof(EndDate) }
                );
            }
        }
    }
}
