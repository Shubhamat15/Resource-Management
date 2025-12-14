using finalproject.Application.DTO;
using finalproject.Application.DTO.EmployeeSkillDto;
using finalproject.Application.DTO.EmployeeSkillDTO;
namespace finalproject.Application.Interfaces
{
    public interface IEmployeeSkillService
    {
            Task<ResponseDto> AddSkillToEmployeeAsync(AddSkillToEmployeeDto dto);
            Task<GetEmployeeSkillsResponseDto> GetEmployeeSkillsAsync(int employeeId);
            Task<ResponseDto> RemoveSkillToEmployeeAsync(RemoveEmployeeSkillDTO dto);
        //Task<(int ResultCode, string ResultMessage)> AddSkillToEmployeeAsync(AddSkillToEmployeeDto dto);
        //Task<(int ResultCode, string ResultMessage, GetEmployeeSkillsDto? EmployeeSkills)>GetEmployeeSkillsAsync(int employeeId);
    }
}

