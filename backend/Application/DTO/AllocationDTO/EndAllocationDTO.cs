using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.AllocationDTO
{
    public class EndAllocationDTO : IValidatableObject
    {
        [Required(ErrorMessage = "EmployeeID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "EmployeeID must be a valid positive number.")]
        public int EmployeeID { get; set; }

        [Required(ErrorMessage = "ProjectID is required.")]
        [Range(1, int.MaxValue, ErrorMessage = "ProjectID must be a valid positive number.")]
        public int ProjectID { get; set; }

        [Required(ErrorMessage = "New end date is required.")]
        [DataType(DataType.Date, ErrorMessage = "Invalid date format.")]
        public DateTime NewEndDate { get; set; }

        // Optional cross-property validation (if needed)
        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            // End date should not be earlier than today (optional)
            if (NewEndDate < DateTime.Today)
            {
                yield return new ValidationResult(
                    "New end date cannot be earlier than today.",
                    new[] { nameof(NewEndDate) }
                );
            }
        }
    }
}
