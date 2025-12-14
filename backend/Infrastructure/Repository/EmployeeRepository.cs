using System.Data;
using Dapper;
using finalproject.Application.DTO.EmployeeDTO;
using finalproject.Domian.Interfaces;
using finalproject.Infrastructure.Database;
using finalproject.Helper;
using Microsoft.Extensions.Logging;

namespace FinalProject.Infrastructure.Repositories
{
    public class EmployeeRepository : IEmployeeRepository
    {
        private readonly ISqlConnectionFactory _sqlconnectionfactory;
        private readonly ILogger<EmployeeRepository> _logger;

        public EmployeeRepository(ISqlConnectionFactory sqlconnectionfactory,
                                  ILogger<EmployeeRepository> logger)
        {
            _sqlconnectionfactory = sqlconnectionfactory;
            _logger = logger;
        }

        public async Task<(int ResultCode, string ResultMessage)> CreateEmployeeAsync(CreateEmployeeDto request)
        {
            try
            {
                _logger.LogInformation("CreateEmployeeAsync started for: {Name}", request.FullName);

                using var connection = _sqlconnectionfactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@FullName", request.FullName);
                parameters.Add("@Email", request.Email);
                parameters.Add("@Phone", request.Phone);
                parameters.Add("@Gender", request.Gender);
                parameters.Add("@DateOfJoining", request.DateOfJoining);
                parameters.Add("@Designation", request.Designation);
                parameters.Add("@ExperienceInYears", request.ExperienceInYears);
                parameters.Add("@ExperienceInMonths", request.ExperienceInMonths);
                parameters.Add("@IsActive", request.IsActive);

                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                await connection.ExecuteAsync(
                    StoredProcedures.CreateEmployee,
                    parameters,
                    commandType: CommandType.StoredProcedure
                );

                var code = parameters.Get<int>("@ResultCode");
                var message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("CreateEmployeeAsync SP finished with Code={Code}, Msg={Msg}", code, message);

                return (code, message);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage, List<GetAllEmployeeDto> Employees)>
            GetAllEmployeesAsync()
        {
            try
            {
                _logger.LogInformation("GetAllEmployeesAsync started.");

                using var connection = _sqlconnectionfactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                var rows = (await connection.QueryAsync<GetAllEmployeeDto>(
                    StoredProcedures.GetAllEmployees,
                    parameters,
                    commandType: CommandType.StoredProcedure
                )).ToList();

                var code = parameters.Get<int>("@ResultCode");
                var message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("GetAllEmployeesAsync finished. Count={Count}", rows.Count);

                return (code, message, rows);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage, GetEmployeeByIdDto Employee)>
            GetEmployeeByIdAsync(int employeeId)
        {
            try
            {
                _logger.LogInformation("GetEmployeeByIdAsync started for EmployeeID={Id}", employeeId);

                using var connection = _sqlconnectionfactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@EmployeeID", employeeId);
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                var row = (await connection.QueryAsync<GetEmployeeByIdDto>(
                    StoredProcedures.GetEmployeeByID,
                    parameters,
                    commandType: CommandType.StoredProcedure
                )).FirstOrDefault();

                var code = parameters.Get<int>("@ResultCode");
                var message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("GetEmployeeByIdAsync finished. Found={Found}", row != null);

                return (code, message, row);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage)> UpdateEmployeeAsync(UpdateEmployeeDto dto)
        {
            try
            {
                _logger.LogInformation("UpdateEmployeeAsync started for EmployeeID={Id}", dto.EmployeeID);

                using var connection = _sqlconnectionfactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@EmployeeID", dto.EmployeeID);
                parameters.Add("@FullName", dto.FullName);
                parameters.Add("@Email", dto.Email);
                parameters.Add("@Phone", dto.Phone);
                parameters.Add("@Gender", dto.Gender);
                parameters.Add("@DateOfJoining", dto.DateOfJoining);
                parameters.Add("@Designation", dto.Designation);
                parameters.Add("@ExperienceInYears", dto.ExperienceInYears);
                parameters.Add("@ExperienceInMonths", dto.ExperienceInMonths);
                parameters.Add("@IsActive", dto.IsActive);

                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                await connection.ExecuteAsync(
                    StoredProcedures.UpdateEmployee,
                    parameters,
                    commandType: CommandType.StoredProcedure
                );

                var code = parameters.Get<int>("@ResultCode");
                var message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("UpdateEmployeeAsync completed. Code={Code}", code);

                return (code, message);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage)> DeleteEmployeeAsync(int employeeId)
        {
            try
            {
                _logger.LogInformation("DeleteEmployeeAsync started for EmployeeID={Id}", employeeId);

                using var connection = _sqlconnectionfactory.CreateConnection();
                var parameters = new DynamicParameters();

                parameters.Add("@EmployeeID", employeeId);
                parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

                await connection.ExecuteAsync(
                    StoredProcedures.DeleteEmployee,
                    parameters,
                    commandType: CommandType.StoredProcedure
                );

                var code = parameters.Get<int>("@ResultCode");
                var message = parameters.Get<string>("@ResultMessage");

                _logger.LogInformation("DeleteEmployeeAsync completed. Code={Code}", code);

                return (code, message);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
