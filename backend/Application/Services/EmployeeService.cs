using finalproject.Application.DTO.EmployeeDTO;
using finalproject.Application.Interfaces;
using finalproject.Domian.Interfaces;

namespace finalproject.Application.Services
{

    public class EmployeeService : IEmployeeService

    {
        private readonly IEmployeeRepository _employeeRepository;
        public EmployeeService(IEmployeeRepository employeeRepository)

        {
            _employeeRepository = employeeRepository;
        }
        public async Task<(int ResultCode, string ResultMessage)> CreateEmployeeAsync(CreateEmployeeDto request)
        {
            try
            {
                return await _employeeRepository.CreateEmployeeAsync(request);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
        public async Task<(int ResultCode, string ResultMessage, List<GetAllEmployeeDto> Employees)> GetAllEmployeesAsync()
        {
            try
            {
                return await _employeeRepository.GetAllEmployeesAsync();
            }
            catch (Exception ex)

            {
                throw;
            }
        }
        public async Task<(int ResultCode, string ResultMessage, GetEmployeeByIdDto Employee)> GetEmployeeByIdAsync(int employeeId)
        {
            try
            {
                return await _employeeRepository.GetEmployeeByIdAsync(employeeId);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
        public async Task<(int ResultCode, string ResultMessage)> UpdateEmployeeAsync(UpdateEmployeeDto dto)
        {
            try
            {
                if (dto.EmployeeID <= 0)
                    return (2, "Invalid EmployeeID.");
                return await _employeeRepository.UpdateEmployeeAsync(dto);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
        public async Task<(int ResultCode, string ResultMessage)> DeleteEmployeeAsync(int employeeId)
        {
            try
            {
                if (employeeId <= 0)
                    return (4, "Invalid EmployeeID.");
                return await _employeeRepository.DeleteEmployeeAsync(employeeId);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}



//using finalproject.Application.DTO.EmployeeDTO;
//using finalproject.Application.DTO;
//using finalproject.Application.Interfaces;
//using finalproject.Domian.Interfaces;
//namespace finalproject.Application.Services
//{
//    public class EmployeeService : IEmployeeService
//    {
//        private readonly IEmployeeRepository _repo;
//        public EmployeeService(IEmployeeRepository repo)
//        {
//            _repo = repo;
//        }

//        // -----------------------
//        // Create
//        // -----------------------
//        public async Task<ResponseDto> CreateEmployeeAsync(CreateEmployeeDto dto)
//        {
//            ValidateCreateDto(dto);
//            // Additional business rules could go here (e.g., check for bench/business rules).
//            return await _repo.CreateEmployeeAsync(dto);
//        }

//        // -----------------------
//        // Update
//        // -----------------------
//        public async Task<ResponseDto> UpdateEmployeeAsync(UpdateEmployeeDto dto)
//        {
//            ValidateUpdateDto(dto);
//            return await _repo.UpdateEmployeeAsync(dto);
//        }

//        // -----------------------
//        // Delete (soft)
//        // -----------------------
//        public async Task<ResponseDto> DeleteEmployeeAsync(int employeeId)
//        {
//            if (employeeId <= 0)
//                throw new ArgumentException("EmployeeID must be a positive integer.", nameof(employeeId));

//            return await _repo.DeleteEmployeeAsync(employeeId);
//        }

//        // -----------------------
//        // Get all
//        // -----------------------
//        public async Task<List<GetAllEmployeeDto>> GetAllEmployeesAsync(bool includeInactive = false)
//        {
//            return await _repo.GetAllEmployeesAsync(includeInactive);
//        }

//        // -----------------------
//        // Get by id
//        // -----------------------
//        public async Task<GetAllEmployeeDto?> GetEmployeeByIdAsync(int employeeId, bool includeInactive = false)
//        {
//            if (employeeId <= 0)
//                throw new ArgumentException("EmployeeID must be a positive integer.", nameof(employeeId));

//            return await _repo.GetEmployeeByIdAsync(employeeId, includeInactive);
//        }

//        // -----------------------
//        // Manual validations (service-level)
//        // -----------------------
//        private static void ValidateCreateDto(CreateEmployeeDto dto)
//        {
//            if (dto is null) throw new ArgumentNullException(nameof(dto));
//            if (string.IsNullOrWhiteSpace(dto.FullName)) throw new ArgumentException("FullName is required.");
//            if (string.IsNullOrWhiteSpace(dto.Email)) throw new ArgumentException("Email is required.");
//            if (!dto.Email.Contains("@")) throw new ArgumentException("Email format seems invalid.");
//            if (!"MFO".Contains(dto.Gender)) throw new ArgumentException("Gender must be one of 'M', 'F', 'O'.");
//            if (dto.ExperienceInYears < 0) throw new ArgumentException("ExperienceInYears must be >= 0.");
//            if (dto.ExperienceInMonths < 0 || dto.ExperienceInMonths >= 12) throw new ArgumentException("ExperienceInMonths must be between 0 and 11.");
//            if (string.IsNullOrWhiteSpace(dto.Designation)) throw new ArgumentException("Designation is required.");
//        }

//        private static void ValidateUpdateDto(UpdateEmployeeDto dto)
//        {
//            if (dto is null) throw new ArgumentNullException(nameof(dto));
//            if (dto.EmployeeID <= 0) throw new ArgumentException("EmployeeID is required and must be > 0.");
//            if (dto.ExperienceInYears.HasValue && dto.ExperienceInYears < 0) throw new ArgumentException("ExperienceInYears must be >= 0.");
//            if (dto.ExperienceInMonths.HasValue && (dto.ExperienceInMonths < 0 || dto.ExperienceInMonths >= 12)) throw new ArgumentException("ExperienceInMonths must be between 0 and 11.");
//            if (dto.Gender.HasValue && !"MFO".Contains(dto.Gender.Value)) throw new ArgumentException("Gender must be one of 'M','F','O'.");
//            // Email uniqueness handled by SP; we don't check DB here to avoid race conditions.
//        }
//    }
//}
