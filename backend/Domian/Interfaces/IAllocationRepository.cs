using finalproject.Application.DTO.AllocationDTO;

namespace finalproject.Domain.Interfaces
{
    public interface IAllocationRepository
    {
        Task<(int ResultCode, string ResultMessage)> AllocateEmployeeAsync(AllocateEmployeeDTO dto);

        Task<(int ResultCode, string ResultMessage)> EndAllocationAsync(EndAllocationDTO request);


        Task<(int ResultCode, string ResultMessage, List<GetAllAllocationsDTO> Data)> GetAllAllocationsAsync();

        Task<(int ResultCode, string ResultMessage, List<EmployeeAllocationHistoryDTO> History)>

    GetEmployeeAllocationHistoryAsync(int employeeId);


    }
}
