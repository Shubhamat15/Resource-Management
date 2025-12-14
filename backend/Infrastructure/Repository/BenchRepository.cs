using System.Data;
using Dapper;
using finalproject.Application.DTO.BenchDTO;
using finalproject.Domian.Interfaces;
using finalproject.Infrastructure.Database;
using finalproject.Helper;
using Microsoft.Extensions.Logging;

namespace FinalProject.Infrastructure.Repositories
{
    public class BenchRepository : IBenchRepository
    {
        private readonly ISqlConnectionFactory _sqlConnectionFactory;
        private readonly ILogger<BenchRepository> _logger;

        public BenchRepository(ISqlConnectionFactory sqlConnectionFactory, ILogger<BenchRepository> logger)
        {
            _sqlConnectionFactory = sqlConnectionFactory;
            _logger = logger;
        }

        // ----------------------------------------------------
        // Get Bench Employee List
        // ----------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, List<GetBenchEmployeesListDTO> Employees)>
            GetBenchEmployeesListAsync(CancellationToken cancellationToken = default)
        {
            try
            {
                _logger.LogInformation("Starting GetBenchEmployeesListAsync");

                using var connection = _sqlConnectionFactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                var rows = (await connection.QueryAsync<GetBenchEmployeesListDTO>(
                    StoredProcedures.GetBenchEmployeesList,
                    parameters,
                    commandType: CommandType.StoredProcedure
                )).ToList();

                int rc = parameters.Get<int>("@ResultCode");
                string msg = parameters.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation("GetBenchEmployeesListAsync completed with RC={RC}, Msg={Msg}, Count={Count}",
                    rc, msg, rows.Count);

                return (rc, msg, rows);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ----------------------------------------------------
        // Get Bench Percentage
        // ----------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, GetBenchPercentageDTO Percentage)>
            GetBenchPercentageAsync(CancellationToken cancellationToken = default)
        {
            try
            {
                _logger.LogInformation("Starting GetBenchPercentageAsync");

                using var connection = _sqlConnectionFactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                var result = (await connection.QueryAsync<GetBenchPercentageDTO>(
                    StoredProcedures.GetBenchPercentage,
                    parameters,
                    commandType: CommandType.StoredProcedure
                )).FirstOrDefault();

                int rc = parameters.Get<int>("@ResultCode");
                string msg = parameters.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation("GetBenchPercentageAsync completed with RC={RC}, Msg={Msg}", rc, msg);

                return (rc, msg, result ?? new GetBenchPercentageDTO());
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ----------------------------------------------------
        // Get Bench Skills
        // ----------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, List<GetBenchSkillsDTO> Skills)>
            GetBenchSkillsAsync(CancellationToken cancellationToken = default)
        {
            try
            {
                _logger.LogInformation("Starting GetBenchSkillsAsync");

                using var connection = _sqlConnectionFactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                var rows = (await connection.QueryAsync<GetBenchSkillsDTO>(
                    StoredProcedures.GetBenchSkills,
                    parameters,
                    commandType: CommandType.StoredProcedure
                )).ToList();

                int rc = parameters.Get<int>("@ResultCode");
                string msg = parameters.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation("GetBenchSkillsAsync completed with RC={RC}, Msg={Msg}, Count={Count}",
                    rc, msg, rows.Count);

                return (rc, msg, rows);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ----------------------------------------------------
        // Get Relevant Employees for Project
        // ----------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, List<GetRelevantEmployeesForProjectDto> Employees)>
            GetRelevantEmployeesForProjectAsync(int projectId, CancellationToken cancellationToken = default)
        {
            if (projectId <= 0)
            {
                _logger.LogWarning("Invalid ProjectID passed: {ProjectID}", projectId);
                return (4, "Invalid ProjectID", new List<GetRelevantEmployeesForProjectDto>());
            }

            try
            {
                _logger.LogInformation("Starting GetRelevantEmployeesForProjectAsync for ProjectID={ProjectID}", projectId);

                using var connection = _sqlConnectionFactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@ProjectID", projectId, DbType.Int32);
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                var rows = (await connection.QueryAsync<GetRelevantEmployeesForProjectDto>(
                    StoredProcedures.GetRelevantEmployeesForProject,
                    parameters,
                    commandType: CommandType.StoredProcedure
                )).ToList();

                int rc = parameters.Get<int>("@ResultCode");
                string msg = parameters.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation(
                    "GetRelevantEmployeesForProjectAsync completed for ProjectID={ProjectID} with RC={RC}, Msg={Msg}, Count={Count}",
                    projectId, rc, msg, rows.Count
                );

                return (rc, msg, rows);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
