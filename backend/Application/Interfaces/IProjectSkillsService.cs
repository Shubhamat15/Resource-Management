using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using finalproject.Application.DTO.ProjectDTO;

namespace finalproject.Application.Interfaces
{
    public interface IProjectSkillsService
    {
        Task<(int ResultCode, string ResultMessage, List<ProjectSkillMappingDto> Mappings)> GetProjectSkillMappingAsync(CancellationToken cancellationToken = default);
        Task<(int ResultCode, string ResultMessage)> AddSkillToProjectAsync(AddSkillToProjectDto dto, CancellationToken cancellationToken = default);
        Task<(int ResultCode, string ResultMessage, List<GetProjectSkillsDto> ProjectSkills)> GetProjectSkillsAsync(int projectId, CancellationToken cancellationToken = default);
        Task<(int ResultCode, string ResultMessage)> RemoveSkillFromProjectAsync(RemoveSkillFromProjectDto dto, CancellationToken cancellationToken = default);
    }
}
