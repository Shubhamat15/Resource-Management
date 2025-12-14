using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.ProjectDto
{
    public class ProjectUpdateDto : IValidatableObject
    {
        [Required(ErrorMessage = "ProjectID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "ProjectID must be a positive number.")]
        public int ProjectID { get; set; }

        [StringLength(200, ErrorMessage = "Project name cannot exceed 200 characters.")]
        public string? ProjectName { get; set; }

        [StringLength(200, ErrorMessage = "Client name cannot exceed 200 characters.")]
        public string? ClientName { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "Capacity must be at least 1.")]
        public int? Capacity { get; set; }

        [DataType(DataType.Date)]
        public DateTime? StartDate { get; set; }

        [DataType(DataType.Date)]
        public DateTime? EndDate { get; set; }

        [RegularExpression("^(Active|Completed|OnHold|NotStarted)$",
            ErrorMessage = "Project status must be 'Active', 'Completed','NotStarted', or 'OnHold'.")]
        public string? ProjectStatus { get; set; }

        // 🔍 Cross-field validation
        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            if (StartDate.HasValue && EndDate.HasValue && EndDate < StartDate)
            {
                yield return new ValidationResult(
                    "End date cannot be earlier than start date.",
                    new[] { nameof(EndDate) }
                );
            }
        }
    }
}
