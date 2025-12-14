using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using finalproject.Application.DTO.ProjectDTO;

namespace finalproject.Domian.Interfaces
{
    public interface IProjectSkillsRepository
    {
        Task<(int ResultCode, string ResultMessage, List<ProjectSkillMappingDto> Mappings)> GetProjectSkillMappingAsync(CancellationToken cancellationToken = default);

        Task<(int ResultCode, string ResultMessage)> AddSkillToProjectAsync(int projectId, int skillId, CancellationToken cancellationToken = default);

        Task<(int ResultCode, string ResultMessage, List<GetProjectSkillsDto> ProjectSkills)> GetProjectSkillsAsync(int projectId, CancellationToken cancellationToken = default);

        Task<(int ResultCode, string ResultMessage)> RemoveSkillFromProjectAsync(int projectId, int skillId, CancellationToken cancellationToken = default);
    }
}
