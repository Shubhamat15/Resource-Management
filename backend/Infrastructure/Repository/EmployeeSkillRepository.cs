using System.Data;
using Dapper;
using finalproject.Application.DTO.EmployeeSkillDTO;
using finalproject.Application.Interfaces;
using finalproject.Infrastructure.Database;
using finalproject.Helper;
using Microsoft.Extensions.Logging;
using finalproject.Application.DTO.EmployeeSkillDto;

namespace finalproject.Infrastructure.Repositories
{
    public class EmployeeSkillRepository : IEmployeeSkillRepository
    {
        private readonly ISqlConnectionFactory _sqlConnectionFactory;
        private readonly ILogger<EmployeeSkillRepository> _logger;

        public EmployeeSkillRepository(
            ISqlConnectionFactory sqlConnectionFactory,
            ILogger<EmployeeSkillRepository> logger)
        {
            _sqlConnectionFactory = sqlConnectionFactory;
            _logger = logger;
        }

        // ---------------------------------------------------
        // Add Skill To Employee
        // ---------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage)> AddSkillToEmployeeAsync(AddSkillToEmployeeDto dto)
        {
            _logger.LogInformation("AddSkillToEmployeeAsync called with EmployeeID={EmployeeID}, SkillID={SkillID}",
                dto.EmployeeID, dto.SkillID);

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();

                var parameters = new DynamicParameters();
                parameters.Add("@EmployeeID", dto.EmployeeID);
                parameters.Add("@SkillID", dto.SkillID);
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 300, direction: ParameterDirection.Output);

                await conn.ExecuteAsync(
                    StoredProcedures.AddSkillToEmployee,
                    parameters,
                    commandType: CommandType.StoredProcedure
                );

                int resultCode = parameters.Get<int>("@ResultCode");
                string message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("AddSkillToEmployeeAsync completed: ResultCode={ResultCode}, Message={Message}", resultCode, message);

                return (resultCode, message);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ---------------------------------------------------
        // Get Employee Skills
        // ---------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage, GetEmployeeSkillsDto? EmployeeSkills)>
            GetEmployeeSkillsAsync(int employeeId)
        {
            _logger.LogInformation("GetEmployeeSkillsAsync called for EmployeeID={EmployeeID}", employeeId);

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();

                var parameters = new DynamicParameters();
                parameters.Add("@EmployeeID", employeeId);
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 300, direction: ParameterDirection.Output);

                var data = await conn.QueryFirstOrDefaultAsync<GetEmployeeSkillsDto>(
                    StoredProcedures.GetEmployeeSkills,
                    parameters,
                    commandType: CommandType.StoredProcedure
                );

                int resultCode = parameters.Get<int>("@ResultCode");
                string message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("GetEmployeeSkillsAsync completed: ResultCode={ResultCode}, Message={Message}", resultCode, message);

                return (resultCode, message, data);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage)> RemoveSkilltoEmployeeAsync(RemoveEmployeeSkillDTO dto)
        {
            _logger.LogInformation("RemoveSkillToEmployeeAsync called with EmployeeID={EmployeeID}, SkillID={SkillID}",
                 dto.EmployeeID, dto.SkillID);

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();

                var parameters = new DynamicParameters();
                parameters.Add("@EmployeeID", dto.EmployeeID);
                parameters.Add("@SkillID", dto.SkillID);
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 300, direction: ParameterDirection.Output);

                await conn.ExecuteAsync(
                    StoredProcedures.RemoveEmployeeSkills,
                    parameters,
                    commandType: CommandType.StoredProcedure
                );

                int resultCode = parameters.Get<int>("@ResultCode");
                string message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("RemoveSkillToEmployeeAsync completed: ResultCode={ResultCode}, Message={Message}", resultCode, message);

                return (resultCode, message);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
