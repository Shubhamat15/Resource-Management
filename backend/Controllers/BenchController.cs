using Microsoft.AspNetCore.Http;
using finalproject.Application.DTO.BenchDTO;
using finalproject.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;

namespace finalproject.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BenchController : ControllerBase
    {
        private readonly IBenchService _benchService;
        private readonly ILogger<BenchController> _logger;

        public BenchController(IBenchService benchService, ILogger<BenchController> logger)
        {
            _benchService = benchService;
            _logger = logger;
        }

        [HttpPost("list")]
        public async Task<IActionResult> GetBenchEmployeesList(CancellationToken cancellationToken)
        {
            try
            {
                var (code, message, employees) = await _benchService.GetBenchEmployeesListAsync(cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message, Employees = employees });
                return BadRequest(new { ResultCode = code, ResultMessage = message, Employees = employees });
            }
            catch(Exception ex)
            {
                throw;
            }
          
        }

        [HttpPost("percentage")]
        public async Task<IActionResult> GetBenchPercentage(CancellationToken cancellationToken)
        {
            try
            {
                var (code, message, percentage) = await _benchService.GetBenchPercentageAsync(cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message, Percentage = percentage });
                return BadRequest(new { ResultCode = code, ResultMessage = message, Percentage = percentage });
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        [HttpPost("skills")]
        public async Task<IActionResult> GetBenchSkills(CancellationToken cancellationToken)
        {
            try
            {
                var (code, message, skills) = await _benchService.GetBenchSkillsAsync(cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message, Skills = skills });
                return BadRequest(new { ResultCode = code, ResultMessage = message, Skills = skills });
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        [HttpPost("relevant-for-project")]
        public async Task<IActionResult> GetRelevantEmployeesForProject([FromBody] GetRelevantEmployeesForProjectRequestDto request, CancellationToken cancellationToken)
        {
            try
            {
                if (request == null) return BadRequest(new { ResultCode = 4, ResultMessage = "Request body is required", Employees = new object[0] });
                if (request.ProjectID <= 0) return BadRequest(new { ResultCode = 4, ResultMessage = "ProjectID must be > 0", Employees = new object[0] });

                var (code, message, employees) = await _benchService.GetRelevantEmployeesForProjectAsync(request.ProjectID, cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message, Employees = employees });
                return BadRequest(new { ResultCode = code, ResultMessage = message, Employees = employees });
            }
            catch(Exception ex)
            {
                throw;
            }
        }
    }
}

