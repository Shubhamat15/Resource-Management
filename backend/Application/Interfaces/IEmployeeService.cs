using finalproject.Domian.Entities;
using finalproject.Application.DTO.EmployeeDTO;
using finalproject.Application.DTO;

namespace finalproject.Application.Interfaces
{
    public interface IEmployeeService
    {
        Task<(int ResultCode, string ResultMessage)> CreateEmployeeAsync(CreateEmployeeDto request);
        Task<(int ResultCode, string ResultMessage, List<GetAllEmployeeDto> Employees)> GetAllEmployeesAsync();
        Task<(int ResultCode, string ResultMessage, GetEmployeeByIdDto Employee)> GetEmployeeByIdAsync(int employeeId);
        Task<(int ResultCode, string ResultMessage)> UpdateEmployeeAsync(UpdateEmployeeDto dto);
        Task<(int ResultCode, string ResultMessage)> DeleteEmployeeAsync(int employeeId);
        }
}
