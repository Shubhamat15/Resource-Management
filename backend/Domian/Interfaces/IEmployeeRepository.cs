using finalproject.Domian.Entities;
using finalproject.Application.DTO.EmployeeDTO;
using finalproject.Application.DTO;

namespace finalproject.Domian.Interfaces
{
    public interface IEmployeeRepository
    {

        Task<(int ResultCode, string ResultMessage)> CreateEmployeeAsync(CreateEmployeeDto request);

        Task<(int ResultCode, string ResultMessage, List<GetAllEmployeeDto> Employees)> GetAllEmployeesAsync();


        Task<(int ResultCode, string ResultMessage, GetEmployeeByIdDto Employee)> GetEmployeeByIdAsync(int employeeId);

        Task<(int ResultCode, string ResultMessage)> UpdateEmployeeAsync(UpdateEmployeeDto dto);

        Task<(int ResultCode, string ResultMessage)> DeleteEmployeeAsync(int employeeId);
        //Task<(int ResultCode, string ResultMessage)> CreateEmployeeAsync(CreateEmployeeDto request);
        //Task<(int ResultCode, string ResultMessage)> UpdateEmployeeAsync(UpdateEmployeeDto dto);
        // Task<ResponseDto> CreateEmployeeAsync(CreateEmployeeDto dto);
        // Task<ResponseDto> UpdateEmployeeAsync(UpdateEmployeeDto dto);
        // Task<ResponseDto> DeleteEmployeeAsync(int employeeId);
        // Task<List<GetAllEmployeeDto>> GetAllEmployeesAsync(bool includeInactive = false);
        //Task<GetAllEmployeeDto?> GetEmployeeByIdAsync(int employeeId, bool includeInactive = false);


    }
}
