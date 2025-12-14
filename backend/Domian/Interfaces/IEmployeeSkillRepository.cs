using finalproject.Application.DTO.EmployeeSkillDto;
using finalproject.Application.DTO.EmployeeSkillDTO;

namespace finalproject.Application.Interfaces
{
    public interface IEmployeeSkillRepository
    {
        Task<(int ResultCode, string ResultMessage)> AddSkillToEmployeeAsync(AddSkillToEmployeeDto dto);
        Task<(int ResultCode, string ResultMessage, GetEmployeeSkillsDto? EmployeeSkills)> GetEmployeeSkillsAsync(int employeeId);
        Task<(int ResultCode, string ResultMessage)> RemoveSkilltoEmployeeAsync(RemoveEmployeeSkillDTO dto);

    }
}


