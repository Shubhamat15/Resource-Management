using finalproject.Application.DTO.AllocationDTO;
using finalproject.Application.Interfaces;
using finalproject.Domain.Interfaces;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace finalproject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AllocationController : ControllerBase
    {
        private readonly IAllocationservice _allocationService;

        public AllocationController(IAllocationservice allocationService)
        {
            _allocationService = allocationService;
        }

        [HttpPost("Allocate")]
        public async Task<IActionResult> AllocateEmployee([FromBody] AllocateEmployeeDTO dto)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var result = await _allocationService.AllocateEmployeeAsync(dto);

                return Ok(new
                {
                    result.ResultCode,
                    result.ResultMessage
                });
            }
            catch (Exception ex)
            {
                throw;
            }
        }


        [HttpPost("EndAllocation")]
        public async Task<IActionResult> EndAllocation([FromBody] EndAllocationDTO request)
        {
            try
            {
                var result = await _allocationService.EndAllocationAsync(request);

                return Ok(new
                {
                    result.ResultCode,
                    result.ResultMessage
                });
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        [HttpPost("GetAllAllocations")]
        public async Task<IActionResult> GetAllAllocations()
        {
            try
            {
                var result = await _allocationService.GetAllAllocationsAsync();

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

        [HttpPost("GetAllocationHistory/{employeeId}")]

        public async Task<IActionResult> GetAllocationHistory(int employeeId)

        {

            try

            {

                if (employeeId <= 0)

                    return BadRequest("Invalid EmployeeID.");

                var result = await _allocationService.GetEmployeeAllocationHistoryAsync(employeeId);

                return Ok(new

                {

                    result.ResultCode,

                    result.ResultMessage,

                    History = result.History

                });

            }

            catch (Exception ex)

            {

                throw;

            }

        }


    }

}
