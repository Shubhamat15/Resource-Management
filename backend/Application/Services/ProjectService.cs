using System.Data;
using finalproject.Application.DTO.ProjectDto;
using finalproject.Application.DTO;
using finalproject.Application.Interfaces;
using finalproject.Domian.Interfaces;
using System.Linq.Expressions;

namespace finalproject.Application.Services
{
    public class ProjectService : IProjectService
    {
        private readonly IProjectRepository _repo;
        public ProjectService(IProjectRepository repo)
        {
            _repo = repo;
        }
        public async Task<ResponseDto> AddProjectAsync(ProjectAddDto dto)
        {
            try
            {
                return await _repo.AddProjectAsync(dto);
            }
            catch
            {
                throw;
            }
           
        }
        public async Task<ResponseDto> UpdateProjectAsync(ProjectUpdateDto dto)
        {
            try
            {
                return await _repo.UpdateProjectAsync(dto);
            }
            catch(Exception ex)
            {
                throw;
            }
        }
            

        public async Task<ResponseDto> DeleteProjectAsync(int projectId)
        {
            try
            {
                return await _repo.DeleteProjectAsync(projectId);
            }
            catch (Exception ex)
            {
                throw;
            }
        } 
        
                   
        public async Task<List<GetAllProject>> GetAllProjectsAsync()
        {
            try
            {
                return await _repo.GetAllProjectsAsync();
            }
            catch(Exception ex)
            {
                throw;
            }
        }
          

        
        public async Task<ProjectGetByIdDto> GetProjectByIdAsync(int projectId)
        {
            try
            {
                return await _repo.GetProjectByIdAsync(projectId);
            }

            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
