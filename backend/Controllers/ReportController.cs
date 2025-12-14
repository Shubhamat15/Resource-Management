using finalproject.Application.Interfaces;
using finalproject.Application.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace finalproject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ReportController : ControllerBase
    {
        private readonly IReportservice _reportService;

        public ReportController(IReportservice reportService)
        {
            _reportService = reportService;
        }

        [HttpPost("History/{employeeId}")]
        public async Task<IActionResult> GetEmployeeAllocationHistory(int employeeId)
        {
            try
            {
                var result = await _reportService.GetEmployeeAllocationHistoryAsync(employeeId);

                return Ok(new
                {
                    result.ResultCode,
                    result.ResultMessage,
                    result.Data
                });
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        [HttpPost("ProjectUtilization")]
        public async Task<IActionResult> GetProjectUtilizationReport()
        {
            try
            {
                var result = await _reportService.GetProjectUtilizationReportAsync();

                return StatusCode(200, new
                {
                    result.ResultCode,
                    result.ResultMessage,
                    Summary = result.Summary,
                    Employees = result.Employees
                });
            }
            catch (Exception ex)
            {
                throw;
            }

        }

        [HttpPost("SkillAvailability")]
        public async Task<IActionResult> GetSkillAvailReport()
        {
            try
            {
                var result = await _reportService.GetSkillAvailabilityReportAsync();

                return StatusCode(200, new
                {
                    result.ResultCode,
                    result.ResultMessage,
                    Data = result.Data
                });
            }

            catch (Exception ex)
            {
                throw;
            }
        }

    }
}
