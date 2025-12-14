using finalproject.Application.DTO.ProjectDto;
using finalproject.Application.Interfaces;
using finalproject.Domian.Entities;
using Microsoft.AspNetCore.Mvc;

namespace finalproject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProjectController : ControllerBase
    {
        private readonly IProjectService _service;

        public ProjectController(IProjectService service)
        {
            _service = service;
        }

        // ⭐ ADD PROJECT (POST)
        [HttpPost("Add")]
        public async Task<IActionResult> AddProject([FromBody] ProjectAddDto dto)
        {
            try
            {
                var result = await _service.AddProjectAsync(dto);
                return Ok(result);
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        // ⭐ UPDATE PROJECT (POST instead of PUT)
        [HttpPost("Update")]
        public async Task<IActionResult> UpdateProject([FromBody] ProjectUpdateDto dto)
        {
            try
            {
                var result = await _service.UpdateProjectAsync(dto);
                return Ok(result);
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        // ⭐ DELETE PROJECT (POST instead of DELETE)
        [HttpPost("Delete")]
        public async Task<IActionResult> DeleteProject([FromBody] ProjectDeleteDto dto)
        {
            try
            {
                var result = await _service.DeleteProjectAsync(dto.ProjectId);
                return Ok(result);
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        // ⭐ GET ALL PROJECTS (POST instead of GET)
        [HttpPost("GetAll")]
        public async Task<IActionResult> GetAllProjects()
        {
            try
            {
                var data = await _service.GetAllProjectsAsync();
                return Ok(data);
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        // ⭐ GET PROJECT BY ID(POST instead of GET)
        [HttpPost("GetById")]
        public async Task<IActionResult> GetProjectById(int ProjectID)
        {
            try
            {
                var result = await _service.GetProjectByIdAsync(ProjectID);
                return Ok(result);
            }
            
            catch(Exception ex)
            {
                throw;
            }
        }
    }
}


