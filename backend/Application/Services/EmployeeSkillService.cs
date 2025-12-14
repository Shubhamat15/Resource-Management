using finalproject.Application.DTO;
using finalproject.Application.DTO.EmployeeSkillDto;
using finalproject.Application.DTO.EmployeeSkillDTO;
using finalproject.Application.Interfaces;

namespace finalproject.Application.Services
{
    public class EmployeeSkillService : IEmployeeSkillService
    {
        private readonly IEmployeeSkillRepository _repo;

        public EmployeeSkillService(IEmployeeSkillRepository repo)
        {
            _repo = repo;
        }

        
        public async Task<ResponseDto> AddSkillToEmployeeAsync(AddSkillToEmployeeDto dto)
        {
            try
            {
                var (code, msg) = await _repo.AddSkillToEmployeeAsync(dto);

                return new ResponseDto
                {
                    ResultCode = code,
                    ResultMessage = msg
                };
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        public async Task<GetEmployeeSkillsResponseDto> GetEmployeeSkillsAsync(int employeeId)
        {
            try
            {
                var (code, msg, skills) = await _repo.GetEmployeeSkillsAsync(employeeId);

                return new GetEmployeeSkillsResponseDto
                {
                    ResultCode = code,
                    ResultMessage = msg,
                    EmployeeSkills = skills
                };
            }
            catch(Exception ex)
            {
                throw;
            }
        }

     
        
        public async Task<ResponseDto> RemoveSkillToEmployeeAsync(RemoveEmployeeSkillDTO dto)
        {
            try
            {
                var (code, msg) = await _repo.RemoveSkilltoEmployeeAsync(dto);

                return new ResponseDto
                {
                    ResultCode = code,
                    ResultMessage = msg
                };
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
