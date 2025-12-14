using System.Data;
using Dapper;
using finalproject.Application.DTO.ProjectDTO;
using finalproject.Domian.Interfaces;
using finalproject.Infrastructure.Database;
using finalproject.Helper;
using Microsoft.Extensions.Logging;

namespace FinalProject.Infrastructure.Repositories
{
    public class ProjectSkillsRepository : IProjectSkillsRepository
    {
        private readonly ISqlConnectionFactory _sqlConnectionFactory;
        private readonly ILogger<ProjectSkillsRepository> _logger;

        public ProjectSkillsRepository(
            ISqlConnectionFactory sqlConnectionFactory,
            ILogger<ProjectSkillsRepository> logger)
        {
            _sqlConnectionFactory = sqlConnectionFactory;
            _logger = logger;
        }

        // ============================================================
        // GET PROJECT SKILL MAPPING
        // ============================================================
        public async Task<(int ResultCode, string ResultMessage, List<ProjectSkillMappingDto> Mappings)>
            GetProjectSkillMappingAsync(CancellationToken cancellationToken = default)
        {
            _logger.LogInformation("GetProjectSkillMappingAsync called");

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();

                var param = new DynamicParameters();
                param.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                param.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                var rows = (await conn.QueryAsync<ProjectSkillMappingDto>(
                    StoredProcedures.GetProjectSkillMapping,
                    param,
                    commandType: CommandType.StoredProcedure)).ToList();

                int code = param.Get<int>("@ResultCode");
                string msg = param.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation("GetProjectSkillMappingAsync completed ResultCode={Code}, Message={Msg}", code, msg);

                return (code, msg, rows);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ============================================================
        // ADD SKILL TO PROJECT
        // ============================================================
        public async Task<(int ResultCode, string ResultMessage)> AddSkillToProjectAsync(
            int projectId,
            int skillId,
            CancellationToken cancellationToken = default)
        {
            _logger.LogInformation(
                "AddSkillToProjectAsync called ProjectID={ProjectID}, SkillID={SkillID}",
                projectId, skillId);

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();

                var param = new DynamicParameters();
                param.Add("@ProjectID", projectId);
                param.Add("@SkillID", skillId);
                param.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                param.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                await conn.ExecuteAsync(StoredProcedures.AddSkillToProject, param, commandType: CommandType.StoredProcedure);

                int code = param.Get<int>("@ResultCode");
                string msg = param.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation("AddSkillToProjectAsync completed ResultCode={Code}, Message={Msg}", code, msg);

                return (code, msg);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ============================================================
        // GET PROJECT SKILLS
        // ============================================================
        public async Task<(int ResultCode, string ResultMessage, List<GetProjectSkillsDto> ProjectSkills)>
            GetProjectSkillsAsync(int projectId, CancellationToken cancellationToken = default)
        {
            _logger.LogInformation("GetProjectSkillsAsync called ProjectID={ProjectID}", projectId);

            if (projectId <= 0)
            {
                _logger.LogWarning("Invalid ProjectID={ProjectID}", projectId);
                return (4, "Invalid Project ID", new List<GetProjectSkillsDto>());
            }

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();

                var param = new DynamicParameters();
                param.Add("@ProjectID", projectId);
                param.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                param.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                var rows = (await conn.QueryAsync<GetProjectSkillsDto>(
                    StoredProcedures.GetProjectSkills,
                    param,
                    commandType: CommandType.StoredProcedure)).ToList();

                int code = param.Get<int>("@ResultCode");
                string msg = param.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation("GetProjectSkillsAsync completed ResultCode={Code}, Message={Msg}", code, msg);

                return (code, msg, rows);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // ============================================================
        // REMOVE SKILL FROM PROJECT
        // ============================================================
        public async Task<(int ResultCode, string ResultMessage)> RemoveSkillFromProjectAsync(
            int projectId,
            int skillId,
            CancellationToken cancellationToken = default)
        {
            _logger.LogInformation(
                "RemoveSkillFromProjectAsync called ProjectID={ProjectID}, SkillID={SkillID}",
                projectId, skillId);

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();

                var param = new DynamicParameters();
                param.Add("@ProjectID", projectId);
                param.Add("@SkillID", skillId);
                param.Add("@ResultCode", dbType: DbType.Int32, direction: ParameterDirection.Output);
                param.Add("@ResultMessage", dbType: DbType.String, size: 200, direction: ParameterDirection.Output);

                await conn.ExecuteAsync(
                    StoredProcedures.RemoveSkillFromProject,
                    param,
                    commandType: CommandType.StoredProcedure);

                int code = param.Get<int>("@ResultCode");
                string msg = param.Get<string>("@ResultMessage") ?? string.Empty;

                _logger.LogInformation("RemoveSkillFromProjectAsync completed Code={Code}, Msg={Msg}", code, msg);

                return (code, msg);
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
