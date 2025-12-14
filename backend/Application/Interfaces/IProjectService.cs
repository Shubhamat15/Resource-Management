using System.Data;
using finalproject.Application.DTO;
using finalproject.Application.DTO.ProjectDto;

namespace finalproject.Application.Interfaces
{
    public interface IProjectService
    {
        Task<ResponseDto> AddProjectAsync(ProjectAddDto dto);
        Task<ResponseDto> UpdateProjectAsync(ProjectUpdateDto dto);
        Task<ResponseDto> DeleteProjectAsync(int projectId);
        Task<List<GetAllProject>> GetAllProjectsAsync();
        Task<ProjectGetByIdDto> GetProjectByIdAsync(int projectId);

        
    }
}
