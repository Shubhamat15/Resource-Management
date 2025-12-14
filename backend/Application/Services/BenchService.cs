using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using finalproject.Application.DTO.BenchDTO;
using finalproject.Application.Interfaces;
using finalproject.Domian.Interfaces;
using Microsoft.Extensions.Logging;

namespace finalproject.Application.Services
{
    public class BenchService : IBenchService
    {
        private readonly IBenchRepository _benchRepository;
        private readonly ILogger<BenchService> _logger;

        public BenchService(IBenchRepository benchRepository, ILogger<BenchService> logger)
        {
            _benchRepository = benchRepository ?? throw new ArgumentNullException(nameof(benchRepository));
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        }

        public async Task<(int ResultCode, string ResultMessage, List<GetBenchEmployeesListDTO> Employees)> GetBenchEmployeesListAsync(CancellationToken cancellationToken = default)
        {
            try
            {
                var (code, msg, employees) = await _benchRepository.GetBenchEmployeesListAsync(cancellationToken).ConfigureAwait(false);
                return (code, msg, employees);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage, GetBenchPercentageDTO Percentage)> GetBenchPercentageAsync(CancellationToken cancellationToken = default)
        {
            try
            {
                var (code, msg, percentage) = await _benchRepository.GetBenchPercentageAsync(cancellationToken).ConfigureAwait(false);
                return (code, msg, percentage);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage, List<GetBenchSkillsDTO> Skills)> GetBenchSkillsAsync(CancellationToken cancellationToken = default)
        {
            try
            {
                var (code, msg, skills) = await _benchRepository.GetBenchSkillsAsync(cancellationToken).ConfigureAwait(false);
                return (code, msg, skills);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage, List<GetRelevantEmployeesForProjectDto> Employees)> GetRelevantEmployeesForProjectAsync(int projectId, CancellationToken cancellationToken = default)
        {
            if (projectId <= 0) return (4, "Invalid ProjectID", new List<GetRelevantEmployeesForProjectDto>());

            try
            {
                var (code, msg, employees) = await _benchRepository.GetRelevantEmployeesForProjectAsync(projectId, cancellationToken).ConfigureAwait(false);
                return (code, msg, employees);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
