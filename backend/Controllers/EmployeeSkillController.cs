using finalproject.Application.DTO;
using finalproject.Application.DTO.EmployeeSkillDto;
using finalproject.Application.DTO.EmployeeSkillDTO;
using finalproject.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace finalproject.API.Controllers
{
    [ApiController]
    [Route("api/employee-skill")]
    public class EmployeeSkillController : ControllerBase
    {
        private readonly IEmployeeSkillService _service;

        public EmployeeSkillController(IEmployeeSkillService service)
        {
            _service = service;
        }
        [HttpPost("add-skill")]
        public async Task<ResponseDto> AddSkillToEmployee([FromBody] AddSkillToEmployeeDto dto)
        {
            try
            {
                return await _service.AddSkillToEmployeeAsync(dto);
            }
            catch(Exception ex)
            {
                throw;
            }
            
        }
        [HttpPost("get-skills")]
        public async Task<GetEmployeeSkillsResponseDto> GetEmployeeSkills(int employeeId)
        {
            try
            {
                return await _service.GetEmployeeSkillsAsync(employeeId);
            }
            catch(Exception ex)
            {
                throw;
            }
            
        }
        [HttpPost("remove-skill")]
        public async Task<ResponseDto> RemoveSkilltoEmployee([FromBody] RemoveEmployeeSkillDTO dto)
        {
            try
            {
                return await _service.RemoveSkillToEmployeeAsync(dto);
            }
            catch (Exception ex)
            {
                throw;
            }

        }

        }
    }
