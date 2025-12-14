using System.Data;
using Dapper;
using finalproject.Application.DTO.ReportAnalysisDTO;
using finalproject.Domain.Interfaces;
using finalproject.Infrastructure.Database;
using Microsoft.Extensions.Logging;
using finalproject.Helper;

namespace FInalProject1.Infrastructure.Repositories
{
    public class ReportsRepository : IReportsRepository
    {
        private readonly ISqlConnectionFactory _sqlConnectionFactory;
        private readonly ILogger<ReportsRepository> _logger;

        public ReportsRepository(ISqlConnectionFactory sqlConnectionFactory, ILogger<ReportsRepository> logger)
        {
            _sqlConnectionFactory = sqlConnectionFactory;
            _logger = logger;
        }

        // ---------------------------------------------------------
        // Employee Allocation History
        // ---------------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, List<GetEmployeeAlloHistoryDTO> Data)>
            GetEmployeeAllocationHistoryAsync(int employeeId)
        {
            _logger.LogInformation(
                "GetEmployeeAllocationHistoryAsync started | EmployeeID={EmployeeID}",
                employeeId);

            try
            {
                using var connection = _sqlConnectionFactory.CreateConnection();

                var parameters = new DynamicParameters();
                parameters.Add("@EmployeeID", employeeId);
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                var result = await connection.QueryAsync<GetEmployeeAlloHistoryDTO>(
                    StoredProcedures.GetEmployeeAllocHistory,
                    parameters,
                    commandType: CommandType.StoredProcedure);

                int code = parameters.Get<int>("@ResultCode");
                string message = parameters.Get<string>("@ResultMessage") ?? "";

                _logger.LogInformation(
                    "GetEmployeeAllocationHistoryAsync completed | ResultCode={ResultCode}, Message={Message}",
                    code, message);

                return (code, message, result.ToList());
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ---------------------------------------------------------
        // Project Utilization Report
        // ---------------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, List<GetProjectUtilizeReportDTO> Summary, List<GetProjectUtilizeReportDTO> Employees)>
            GetProjectUtilizationReportAsync()
        {
            _logger.LogInformation("GetProjectUtilizationReportAsync started");

            try
            {
                using var connection = _sqlConnectionFactory.CreateConnection();

                var parameters = new DynamicParameters();
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                using var multi = await connection.QueryMultipleAsync(
                    StoredProcedures.GetProjectUtilReport,
                    parameters,
                    commandType: CommandType.StoredProcedure);

                var summary = (await multi.ReadAsync<GetProjectUtilizeReportDTO>()).ToList();
                var employees = (await multi.ReadAsync<GetProjectUtilizeReportDTO>()).ToList();

                int code = parameters.Get<int>("@ResultCode");
                string message = parameters.Get<string>("@ResultMessage") ?? "";

                _logger.LogInformation(
                    "GetProjectUtilizationReportAsync completed | ResultCode={ResultCode}, Message={Message}",
                    code, message);

                return (code, message, summary, employees);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ---------------------------------------------------------
        // Skill Availability Report
        // ---------------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, List<GetSkillAvailReportDTO> Data)>
            GetSkillAvailabilityReportAsync()
        {
            _logger.LogInformation("GetSkillAvailabilityReportAsync started");

            try
            {
                using var connection = _sqlConnectionFactory.CreateConnection();

                var parameters = new DynamicParameters();
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                var data = await connection.QueryAsync<GetSkillAvailReportDTO>(
                    StoredProcedures.GetSkillAvailabilityReport,
                    parameters,
                    commandType: CommandType.StoredProcedure);

                int code = parameters.Get<int>("@ResultCode");
                string message = parameters.Get<string>("@ResultMessage") ?? "";

                _logger.LogInformation(
                    "GetSkillAvailabilityReportAsync completed | ResultCode={ResultCode}, Message={Message}",
                    code, message);

                return (code, message, data.ToList());
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
