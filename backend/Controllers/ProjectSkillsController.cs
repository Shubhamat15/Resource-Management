using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using finalproject.Application.DTO.ProjectDTO;
using finalproject.Application.Interfaces;
using Microsoft.Extensions.Logging;

namespace finalproject.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProjectSkillsController : ControllerBase
    {
        private readonly IProjectSkillsService _service;
        private readonly ILogger<ProjectSkillsController> _logger;

        public ProjectSkillsController(IProjectSkillsService service, ILogger<ProjectSkillsController> logger)
        {
            _service = service;
            _logger = logger;
        }

        [HttpPost("mapping")]
        public async Task<IActionResult> GetProjectSkillMapping(CancellationToken cancellationToken)
        {
            try
            {
                var (code, message, mappings) = await _service.GetProjectSkillMappingAsync(cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message, Mappings = mappings });
                return BadRequest(new { ResultCode = code, ResultMessage = message, Mappings = mappings });
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        [HttpPost("add-skill")]
        public async Task<IActionResult> AddSkillToProject([FromBody] AddSkillToProjectDto dto, CancellationToken cancellationToken)
        {
            try
            {
                var (code, message) = await _service.AddSkillToProjectAsync(dto, cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message });
                return BadRequest(new { ResultCode = code, ResultMessage = message });
            } 
            catch(Exception ex)
            {
                throw;
            }
        }

        [HttpPost("project-skills")]
        public async Task<IActionResult> GetProjectSkills([FromBody] int projectId, CancellationToken cancellationToken)
        {
            try
            {
                if (projectId <= 0) return BadRequest(new { ResultCode = 4, ResultMessage = "ProjectID must be > 0", ProjectSkills = new object[0] });
                var (code, message, projectSkills) = await _service.GetProjectSkillsAsync(projectId, cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message, ProjectSkills = projectSkills });
                return BadRequest(new { ResultCode = code, ResultMessage = message, ProjectSkills = projectSkills });
            }
            catch(Exception ex)
            {
                throw;
            }
        }

        [HttpPost("remove-skill")]
        public async Task<IActionResult> RemoveSkillFromProject([FromBody] RemoveSkillFromProjectDto dto, CancellationToken cancellationToken)
        {
            try
            {
                var (code, message) = await _service.RemoveSkillFromProjectAsync(dto, cancellationToken);
                if (code == 0) return Ok(new { ResultCode = code, ResultMessage = message });
                return BadRequest(new { ResultCode = code, ResultMessage = message });
            }
            catch(Exception ex)
            {
                throw;
            }
        }
    }
}
