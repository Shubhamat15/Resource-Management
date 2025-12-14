using System.Data;
using Dapper;
using finalproject.Application.DTO.AllocationDTO;
using finalproject.Domain.Interfaces;
using finalproject.Helper;
using finalproject.Infrastructure.Database;
//using FinalProject1.Helper;
using Microsoft.Extensions.Logging;

public class AllocationRepository : IAllocationRepository
{
    private readonly ISqlConnectionFactory _sqlconnectionfactory;
    private readonly ILogger<AllocationRepository> _logger;

    public AllocationRepository(
        ISqlConnectionFactory sqlconnectionfactory,
        ILogger<AllocationRepository> logger)
    {
        _sqlconnectionfactory = sqlconnectionfactory;
        _logger = logger;
    }

    // --------------------------------------------------------
    // Allocate Employee
    // --------------------------------------------------------
    public async Task<(int ResultCode, string ResultMessage)> AllocateEmployeeAsync(AllocateEmployeeDTO request)
    {
        try
        {
            _logger.LogInformation(
                "Starting AllocateEmployeeAsync | EmployeeID={EmployeeID}, ProjectID={ProjectID}",
                request.EmployeeID, request.ProjectID);

            using var connection = _sqlconnectionfactory.CreateConnection();

            var parameters = new DynamicParameters();
            parameters.Add("@EmployeeID", request.EmployeeID);
            parameters.Add("@ProjectID", request.ProjectID);
            parameters.Add("@AllocationStartDate", request.AllocationStartDate);
            parameters.Add("@AllocationEndDate", request.AllocationEndDate);
            parameters.Add("@AllocationPercentage", request.AllocationPercentage);
            parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
            parameters.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

            await connection.ExecuteAsync(
                StoredProcedures.AllocateEmployee,
                parameters,
                commandType: CommandType.StoredProcedure);

            int resultCode = parameters.Get<int>("@ResultCode");
            string resultMessage = parameters.Get<string>("@ResultMessage");

            _logger.LogInformation(
                "AllocateEmployeeAsync completed | ResultCode={ResultCode}, Message={Message}",
                resultCode, resultMessage);

            return (resultCode, resultMessage);
        }
        catch (Exception ex)
        {
            throw;
        }
    }

    // --------------------------------------------------------
    // End Employee Allocation
    // --------------------------------------------------------
    public async Task<(int ResultCode, string ResultMessage)> EndAllocationAsync(EndAllocationDTO request)
    {
        try
        {
            _logger.LogInformation(
                "Starting EndAllocationAsync | EmployeeID={EmployeeID}, ProjectID={ProjectID}",
                request.EmployeeID, request.ProjectID);

            using var connection = _sqlconnectionfactory.CreateConnection();

            var parameters = new DynamicParameters();
            parameters.Add("@EmployeeID", request.EmployeeID);
            parameters.Add("@ProjectID", request.ProjectID);
            parameters.Add("@NewEndDate", request.NewEndDate);
            parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
            parameters.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

            await connection.ExecuteAsync(
                StoredProcedures.EndAllocation,
                parameters,
                commandType: CommandType.StoredProcedure);

            int resultCode = parameters.Get<int>("@ResultCode");
            string resultMessage = parameters.Get<string>("@ResultMessage");

            _logger.LogInformation(
                "EndAllocationAsync completed | ResultCode={ResultCode}, Message={Message}",
                resultCode, resultMessage);

            return (resultCode, resultMessage);
        }
        catch (Exception ex)
        {
            throw;
        }
    }

    // --------------------------------------------------------
    // Get All Allocations
    // --------------------------------------------------------
    public async Task<(int ResultCode, string ResultMessage, List<GetAllAllocationsDTO> Data)>
        GetAllAllocationsAsync()
    {
        try
        {
            _logger.LogInformation("Starting GetAllAllocationsAsync");

            using var connection = _sqlconnectionfactory.CreateConnection();

            var parameters = new DynamicParameters();
            parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
            parameters.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

            var result = (await connection.QueryAsync<GetAllAllocationsDTO>(
                StoredProcedures.GetAllAllocations,
                parameters,
                commandType: CommandType.StoredProcedure)).ToList();

            int resultCode = parameters.Get<int>("@ResultCode");
            string resultMessage = parameters.Get<string>("@ResultMessage");

            _logger.LogInformation(
                "GetAllAllocationsAsync completed | ResultCode={ResultCode}, Message={Message}, Count={Count}",
                resultCode, resultMessage, result.Count);

            return (resultCode, resultMessage, result);
        }
        catch (Exception ex)
        {
            throw;
        }
    }

    public async Task<(int ResultCode, string ResultMessage, List<EmployeeAllocationHistoryDTO> History)>

     GetEmployeeAllocationHistoryAsync(int employeeId)

    {

        try

        {

            _logger.LogInformation("Starting GetEmployeeAllocationHistoryAsync | EmployeeID={EmployeeID}", employeeId);

            using var connection = _sqlconnectionfactory.CreateConnection();

            var parameters = new DynamicParameters();

            parameters.Add("@EmployeeID", employeeId);

            parameters.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);

            parameters.Add("@ResultMessage", dbType: DbType.String, size: 400, direction: ParameterDirection.Output);

            var history = (await connection.QueryAsync<EmployeeAllocationHistoryDTO>(

                StoredProcedures.GetEmployeeAllocHistory,

                parameters,

                commandType: CommandType.StoredProcedure)).ToList();

            int resultCode = parameters.Get<int>("@ResultCode");

            string resultMessage = parameters.Get<string>("@ResultMessage");

            _logger.LogInformation(

                "GetEmployeeAllocationHistoryAsync completed | ResultCode={ResultCode}, Message={Message}, Count={Count}",

                resultCode, resultMessage, history.Count);

            return (resultCode, resultMessage, history);

        }

        catch (Exception ex)

        {

            _logger.LogError(ex, "Error occurred in GetEmployeeAllocationHistoryAsync | EmployeeID={EmployeeID}", employeeId);

            throw;

        }

    }

}
