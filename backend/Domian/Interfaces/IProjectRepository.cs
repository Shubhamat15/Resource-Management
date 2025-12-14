using System.Data;
using finalproject.Application.DTO;
using finalproject.Application.DTO.ProjectDto;

namespace finalproject.Domian.Interfaces
{
    public interface IProjectRepository
    {
        Task<ResponseDto> AddProjectAsync(ProjectAddDto dto);
        Task<ResponseDto> UpdateProjectAsync(ProjectUpdateDto dto);
        Task<ResponseDto> DeleteProjectAsync(int projectId);
        Task<List<GetAllProject>> GetAllProjectsAsync();
        Task<ProjectGetByIdDto> GetProjectByIdAsync(int projectId);

        //Task<(int ResultCode, string ResultMessage)> AddProjectAsync(ProjectAddDto dto);
        //Task<(int ResultCode, string ResultMessage)> UpdateProjectAsync(ProjectUpdateDto dto);
        //Task<(int ResultCode, string ResultMessage)> DeleteProjectAsync(int projectId);
        //Task<DataTable> GetAllProjectsAsync();
    }
}
