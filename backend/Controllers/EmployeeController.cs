using finalproject.Application.DTO.EmployeeDTO;
using finalproject.Application.DTO;
using finalproject.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace finalProject.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    public class EmployeeController : ControllerBase
    {
        private readonly IEmployeeService _employeeService;

        public EmployeeController(IEmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        [HttpPost("create")]
        public async Task<IActionResult> CreateEmployee([FromBody] CreateEmployeeDto request)
        {
            try
            {
                var (code, message) = await _employeeService.CreateEmployeeAsync(request);
                return Ok(new { ResultCode = code, ResultMessage = message });
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        [HttpPost("GetAllEmployees")]
        public async Task<IActionResult> GetAllEmployees()
        {
            try
            {
                var result = await _employeeService.GetAllEmployeesAsync();
                return Ok(new { result.ResultCode, result.ResultMessage, result.Employees });
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        [HttpPost("GetById/{id}")]
        public async Task<IActionResult> GetEmployeeById(int id)
        {
            try
            {
                var result = await _employeeService.GetEmployeeByIdAsync(id);
                return Ok(new { result.ResultCode, result.ResultMessage, result.Employee });
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        [HttpPost("UpdateEmployee")]
        public async Task<IActionResult> UpdateEmployee([FromBody] UpdateEmployeeDto dto)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var result = await _employeeService.UpdateEmployeeAsync(dto);
                return Ok(new { result.ResultCode, result.ResultMessage });
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        [HttpPost("Delete/{id}")]
        public async Task<IActionResult> DeleteEmployee(int id)
        {
            try
            {
                var result = await _employeeService.DeleteEmployeeAsync(id);
                return Ok(new { result.ResultCode, result.ResultMessage });
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
