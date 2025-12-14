using finalproject.Application.DTO.SkillsDto;
using finalproject.Application.Interfaces;
using finalproject.Application.Services;
using finalproject.Domian.Entities;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
namespace finalproject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SkillController : ControllerBase
    {
        private readonly ISkillService _service;

        public SkillController(ISkillService service)
        {
            _service = service;
        }

        // ⭐ CREATE
        [HttpPost("Add")]
        public async Task<IActionResult> AddSkill([FromBody] AddSkillDto dto)
        {
            try
            {
                var result = await _service.AddSkillAsync(dto);
                return Ok(result);
            }

            catch(Exception ex)
            {
                throw;
            }
        }

        // ⭐ UPDATE
        [HttpPost("Update")]
        public async Task<IActionResult> UpdateSkill([FromBody] UpdateSkillDto dto)
        {
            try
            {
                var result = await _service.UpdateSkillAsync(dto);
                return Ok(result);
            }

            catch(Exception ex)
            {
                throw;
            }
        }

        // ⭐ DELETE (POST instead of DELETE)
        [HttpPost("Delete")]
        public async Task<IActionResult> DeleteSkill([FromBody] DeleteSkillDto dto)
        {
            try
            {
                var result = await _service.DeleteSkillAsync(dto.SkillID);
                return Ok(result);
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        // ⭐ GET ALL (POST instead of GET)
        [HttpPost("GetAll")]
        public async Task<IActionResult> GetAllSkills()
        {
            try
            {
                var result = await _service.GetAllSkillsAsync();
                return Ok(result);  // returns JSON
            }
            catch(Exception ex)
            {
                throw;
            }
        }
    }
}







