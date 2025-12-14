using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.AllocationDTO
{
    public class AllocateEmployeeDTO : IValidatableObject
    {
        [Required(ErrorMessage = "EmployeeID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "EmployeeID must be a valid positive number.")]
        public int EmployeeID { get; set; }

        [Required(ErrorMessage = "ProjectID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "ProjectID must be a valid positive number.")]
        public int ProjectID { get; set; }

        [Required(ErrorMessage = "Allocation start date is required.")]
        [DataType(DataType.Date, ErrorMessage = "Start date must be a valid date.")]
        public DateTime AllocationStartDate { get; set; }

        [DataType(DataType.Date, ErrorMessage = "End date must be a valid date.")]
        public DateTime? AllocationEndDate { get; set; }

        [Range(1, 100, ErrorMessage = "Allocation percentage must be between 1 and 100.")]
        public decimal AllocationPercentage { get; set; } = 100;

        // 🔍 Cross-field validation
        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            // End date must be after start date (when provided)
            if (AllocationEndDate.HasValue && AllocationEndDate < AllocationStartDate)
            {
                yield return new ValidationResult(
                    "Allocation end date cannot be earlier than start date.",
                    new[] { nameof(AllocationEndDate) }
                );
            }
        }
    }
}
