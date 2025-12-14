using finalproject.Application.DTO.AllocationDTO;
using finalproject.Application.Interfaces;
using finalproject.Domain.Interfaces;

namespace FInalProject1.Application.Services
{
    public class AllocationService : IAllocationservice
    {
        private readonly IAllocationRepository _repository;

        public AllocationService(IAllocationRepository repository)
        {
            _repository = repository;
        }

        public async Task<(int ResultCode, string ResultMessage)> AllocateEmployeeAsync(AllocateEmployeeDTO dto)
        {
            try
            {
                return await _repository.AllocateEmployeeAsync(dto);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
        public async Task<(int ResultCode, string ResultMessage)> EndAllocationAsync(EndAllocationDTO request)
        {
            try
            {
                return await _repository.EndAllocationAsync(request);
            }
            catch (Exception ex)
            {
                throw;
            }

        }
        public async Task<(int ResultCode, string ResultMessage, List<GetAllAllocationsDTO> Data)> GetAllAllocationsAsync()
        {
            try
            {
                return await _repository.GetAllAllocationsAsync();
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

                return await _repository.GetEmployeeAllocationHistoryAsync(employeeId);

            }

            catch (Exception)

            {

                throw;

            }

        }

    }
}

