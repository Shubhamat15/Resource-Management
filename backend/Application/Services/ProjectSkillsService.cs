using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using finalproject.Application.DTO.ProjectDTO;
using finalproject.Application.Interfaces;
using finalproject.Domian.Interfaces;
using Microsoft.Extensions.Logging;

namespace finalproject.Application.Services
{
    public class ProjectSkillsService : IProjectSkillsService
    {
        private readonly IProjectSkillsRepository _repository;
        private readonly ILogger<ProjectSkillsService> _logger;

        public ProjectSkillsService(IProjectSkillsRepository repository, ILogger<ProjectSkillsService> logger)
        {
            _repository = repository ?? throw new ArgumentNullException(nameof(repository));
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
        }

        public async Task<(int ResultCode, string ResultMessage, List<ProjectSkillMappingDto> Mappings)> GetProjectSkillMappingAsync(CancellationToken cancellationToken = default)
        {
            try
            {
                var (code, msg, mappings) = await _repository.GetProjectSkillMappingAsync(cancellationToken).ConfigureAwait(false);
                return (code, msg, mappings);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage)> AddSkillToProjectAsync(AddSkillToProjectDto dto, CancellationToken cancellationToken = default)
        {
            if (dto == null) return (4, "Request body is required");
            if (dto.ProjectID <= 0) return (4, "Invalid ProjectID");
            if (dto.SkillID <= 0) return (4, "Invalid SkillID");

            try
            {
                var (code, msg) = await _repository.AddSkillToProjectAsync(dto.ProjectID, dto.SkillID, cancellationToken).ConfigureAwait(false);
                return (code, msg);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage, List<GetProjectSkillsDto> ProjectSkills)> GetProjectSkillsAsync(int projectId, CancellationToken cancellationToken = default)
        {
            if (projectId <= 0) return (4, "Invalid ProjectID", new List<GetProjectSkillsDto>());

            try
            {
                var (code, msg, rows) = await _repository.GetProjectSkillsAsync(projectId, cancellationToken).ConfigureAwait(false);
                return (code, msg, rows);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        public async Task<(int ResultCode, string ResultMessage)> RemoveSkillFromProjectAsync(RemoveSkillFromProjectDto dto, CancellationToken cancellationToken = default)
        {
            if (dto == null) return (4, "Request body is required");
            if (dto.ProjectID <= 0) return (4, "Invalid ProjectID");
            if (dto.SkillID <= 0) return (4, "Invalid SkillID");

            try
            {
                var (code, msg) = await _repository.RemoveSkillFromProjectAsync(dto.ProjectID, dto.SkillID, cancellationToken).ConfigureAwait(false);
                return (code, msg);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
