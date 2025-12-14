using finalproject.Application.DTO.ReportAnalysisDTO;
using finalproject.Application.Interfaces;
using finalproject.Domain.Interfaces;
using finalproject.Infrastructure.Repositories;

namespace finalproject.Application.Services
{
    public class ReportService: IReportservice
    {
        private readonly IReportsRepository _reportsRepository;

        public ReportService(IReportsRepository reportsRepository)
        {
            _reportsRepository = reportsRepository;
        }
        public async Task<(int ResultCode, string ResultMessage, List<GetEmployeeAlloHistoryDTO> Data)>GetEmployeeAllocationHistoryAsync(int employeeId)
        {
            try
            {
                return await _reportsRepository.GetEmployeeAllocationHistoryAsync(employeeId);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage,List<GetProjectUtilizeReportDTO> Summary,List<GetProjectUtilizeReportDTO> Employees)>
        GetProjectUtilizationReportAsync()
        {
            try
            {
                return await _reportsRepository.GetProjectUtilizationReportAsync();
            }
            catch(Exception ex)
            {
                throw;
            }
            
        }

        public async Task<(int ResultCode, string ResultMessage, List<GetSkillAvailReportDTO> Data)>GetSkillAvailabilityReportAsync()
        {
            try
            {
                return await _reportsRepository.GetSkillAvailabilityReportAsync();
            }
            catch(Exception ex)
            {
                throw;
            }
           
        }


    }
}
