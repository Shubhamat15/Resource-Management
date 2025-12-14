
using finalproject.Application.DTO.BenchDTO;

namespace finalproject.Application.Interfaces
{
    public interface IBenchService
    {
        Task<(int ResultCode, string ResultMessage, List<GetBenchEmployeesListDTO> Employees)> GetBenchEmployeesListAsync(CancellationToken cancellationToken = default);
        Task<(int ResultCode, string ResultMessage, GetBenchPercentageDTO Percentage)> GetBenchPercentageAsync(CancellationToken cancellationToken = default);
        Task<(int ResultCode, string ResultMessage, List<GetBenchSkillsDTO> Skills)> GetBenchSkillsAsync(CancellationToken cancellationToken = default);
        Task<(int ResultCode, string ResultMessage, List<GetRelevantEmployeesForProjectDto> Employees)> GetRelevantEmployeesForProjectAsync(int projectId, CancellationToken cancellationToken = default);
    }
}
