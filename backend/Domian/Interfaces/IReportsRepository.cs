using finalproject.Application.DTO.ReportAnalysisDTO;

namespace finalproject.Domain.Interfaces
{
    public interface IReportsRepository
    {
        Task<(int ResultCode, string ResultMessage, List<GetEmployeeAlloHistoryDTO> Data)> GetEmployeeAllocationHistoryAsync(int employeeId);

        Task<(int ResultCode, string ResultMessage,List<GetProjectUtilizeReportDTO> Summary,List<GetProjectUtilizeReportDTO> Employees)>
            GetProjectUtilizationReportAsync();

        Task<(int ResultCode, string ResultMessage, List<GetSkillAvailReportDTO> Data)>GetSkillAvailabilityReportAsync();

    }
}
