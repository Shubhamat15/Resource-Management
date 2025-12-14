using System;

using System.Collections.Generic;

using System.ComponentModel.DataAnnotations;

namespace finalproject.Application.DTO.AllocationDTO

{

    public class EmployeeAllocationHistoryDTO : IValidatableObject

    {

        [Range(1, int.MaxValue, ErrorMessage = "AllocationID must be a valid positive number.")]

        public int AllocationID { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "EmployeeID must be a valid positive number.")]

        public int EmployeeID { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "ProjectID must be a valid positive number.")]

        public int ProjectID { get; set; }

        public string ProjectName { get; set; }

        [DataType(DataType.Date, ErrorMessage = "Invalid start date format.")]

        public DateTime AllocationStartDate { get; set; }

        [DataType(DataType.Date, ErrorMessage = "Invalid end date format.")]

        public DateTime? AllocationEndDate { get; set; }

        [Range(0, 100, ErrorMessage = "Allocation percentage must be between 0 and 100.")]

        public decimal AllocationPercentage { get; set; }

        // ✔ Allow DB to send null/missing end date (ongoing allocations)

        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)

        {

            // End date (if exists) must be >= start date

            if (AllocationEndDate.HasValue && AllocationEndDate.Value < AllocationStartDate)

            {

                yield return new ValidationResult(

                    "End date cannot be earlier than the start date.",

                    new[] { nameof(AllocationEndDate) }

                );

            }

        }

    }

}

