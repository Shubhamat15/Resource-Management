using System.Data;
using finalproject.Application.DTO.ProjectDto;
using finalproject.Domian.Interfaces;
using Microsoft.Data.SqlClient;
using finalproject.Application.DTO;
using finalproject.Infrastructure.Database;
using Microsoft.Extensions.Logging;
using finalproject.Helper;

namespace finalproject.Infrastructure.Repository
{
    public class ProjectRepository : IProjectRepository
    {
        private readonly ISqlConnectionFactory _sqlConnectionFactory;
        private readonly ILogger<ProjectRepository> _logger;

        public ProjectRepository(
            ISqlConnectionFactory sqlConnectionFactory,
            ILogger<ProjectRepository> logger)
        {
            _sqlConnectionFactory = sqlConnectionFactory;
            _logger = logger;
        }

        // =============================================================
        // ADD PROJECT
        // =============================================================
        public async Task<ResponseDto> AddProjectAsync(ProjectAddDto dto)
        {
            var response = new ResponseDto();

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();
                using var cmd = new SqlCommand(StoredProcedures.AddProject, conn)
                {
                    CommandType = CommandType.StoredProcedure
                };

                cmd.Parameters.AddWithValue("@ProjectName", dto.ProjectName);
                cmd.Parameters.AddWithValue("@ClientName", dto.ClientName ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@Capacity", dto.Capacity);
                cmd.Parameters.AddWithValue("@StartDate", dto.StartDate);
                cmd.Parameters.AddWithValue("@EndDate", dto.EndDate);
                cmd.Parameters.AddWithValue("@ProjectStatus", dto.ProjectStatus ?? "Active");

                var codeParam = new SqlParameter("@StatusCode", SqlDbType.Int)
                { Direction = ParameterDirection.Output };

                var messageParam = new SqlParameter("@StatusMessage", SqlDbType.NVarChar, 400)
                { Direction = ParameterDirection.Output };

                cmd.Parameters.Add(codeParam);
                cmd.Parameters.Add(messageParam);

                await conn.OpenAsync();
                await cmd.ExecuteNonQueryAsync();

                response.ResultCode = (int)codeParam.Value;
                response.ResultMessage = messageParam.Value?.ToString();
            }
            catch (Exception ex)
            {
                throw;
            }

            return response;
        }

        // =============================================================
        // UPDATE PROJECT
        // =============================================================
        public async Task<ResponseDto> UpdateProjectAsync(ProjectUpdateDto dto)
        {
            var response = new ResponseDto();

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();
                using var cmd = new SqlCommand(StoredProcedures.UpdateProject, conn)
                {
                    CommandType = CommandType.StoredProcedure
                };

                cmd.Parameters.AddWithValue("@ProjectID", dto.ProjectID);
                cmd.Parameters.AddWithValue("@ProjectName", dto.ProjectName ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@ClientName", dto.ClientName ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@Capacity", dto.Capacity ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@StartDate", dto.StartDate ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@EndDate", dto.EndDate ?? (object)DBNull.Value);
                cmd.Parameters.AddWithValue("@ProjectStatus", dto.ProjectStatus ?? (object)DBNull.Value);

                var codeParam = new SqlParameter("@StatusCode", SqlDbType.Int)
                { Direction = ParameterDirection.Output };

                var messageParam = new SqlParameter("@StatusMessage", SqlDbType.NVarChar, 400)
                { Direction = ParameterDirection.Output };

                cmd.Parameters.Add(codeParam);
                cmd.Parameters.Add(messageParam);

                await conn.OpenAsync();
                await cmd.ExecuteNonQueryAsync();

                response.ResultCode = (int)codeParam.Value;
                response.ResultMessage = messageParam.Value?.ToString();
            }
            catch (Exception ex)
            {
                throw;
            }

            return response;
        }

        // =============================================================
        // DELETE PROJECT (SOFT DELETE)
        // =============================================================
        public async Task<ResponseDto> DeleteProjectAsync(int projectId)
        {
            var response = new ResponseDto();

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();
                using var cmd = new SqlCommand(StoredProcedures.DeleteProject, conn)
                {
                    CommandType = CommandType.StoredProcedure
                };

                cmd.Parameters.AddWithValue("@ProjectID", projectId);

                var codeParam = new SqlParameter("@StatusCode", SqlDbType.Int)
                { Direction = ParameterDirection.Output };

                var messageParam = new SqlParameter("@StatusMessage", SqlDbType.NVarChar, 400)
                { Direction = ParameterDirection.Output };

                cmd.Parameters.Add(codeParam);
                cmd.Parameters.Add(messageParam);

                await conn.OpenAsync();
                await cmd.ExecuteNonQueryAsync();

                response.ResultCode = (int)codeParam.Value;
                response.ResultMessage = messageParam.Value?.ToString();
            }
            catch (Exception ex)
            {
                throw;
            }

            return response;
        }

        // =============================================================
        // GET ALL PROJECTS
        // =============================================================
        public async Task<List<GetAllProject>> GetAllProjectsAsync()

        {
            try
            {
                var list = new List<GetAllProject>();

                using var conn = _sqlConnectionFactory.CreateConnection();

                using var cmd = new SqlCommand(StoredProcedures.GetAllProjects, conn)

                {

                    CommandType = CommandType.StoredProcedure

                };

                var codeParam = new SqlParameter("@ResultCode", SqlDbType.Int) { Direction = ParameterDirection.Output };

                var messageParam = new SqlParameter("@ResultMessage", SqlDbType.NVarChar, 400) { Direction = ParameterDirection.Output };

                cmd.Parameters.Add(codeParam);

                cmd.Parameters.Add(messageParam);

                await conn.OpenAsync();

                using var reader = await cmd.ExecuteReaderAsync();

                while (await reader.ReadAsync())

                {

                    list.Add(new GetAllProject

                    {

                        ProjectID = reader["ProjectID"] != DBNull.Value ? Convert.ToInt32(reader["ProjectID"]) : 0,

                        ProjectName = reader["ProjectName"]?.ToString(),

                        ClientName = reader["ClientName"]?.ToString(),

                        Capacity = reader["Capacity"] != DBNull.Value ? Convert.ToInt32(reader["Capacity"]) : 0,

                        StartDate = reader["StartDate"] != DBNull.Value ? Convert.ToDateTime(reader["StartDate"]) : DateTime.MinValue,

                        EndDate = reader["EndDate"] != DBNull.Value ? Convert.ToDateTime(reader["EndDate"]) : DateTime.MinValue,

                        ProjectStatus = reader["ProjectStatus"]?.ToString()

                    });

                }

                return list;
            }
            catch(Exception ex)
            {
                throw;
            }
            

        }



        // =============================================================
        // GET PROJECT BY ID
        // =============================================================
        public async Task<ProjectGetByIdDto> GetProjectByIdAsync(int projectId)
        {
            ProjectGetByIdDto project = null;

            try
            {
                using var conn = _sqlConnectionFactory.CreateConnection();
                using var cmd = new SqlCommand(StoredProcedures.GetProjectById, conn)
                {
                    CommandType = CommandType.StoredProcedure
                };

                cmd.Parameters.AddWithValue("@ProjectID", projectId);

                var codeParam = new SqlParameter("@StatusCode", SqlDbType.Int)
                { Direction = ParameterDirection.Output };

                var messageParam = new SqlParameter("@StatusMessage", SqlDbType.NVarChar, 400)
                { Direction = ParameterDirection.Output };

                cmd.Parameters.Add(codeParam);
                cmd.Parameters.Add(messageParam);

                await conn.OpenAsync();
                using var reader = await cmd.ExecuteReaderAsync();

                if (await reader.ReadAsync())
                {
                    project = new ProjectGetByIdDto
                    {
                        ProjectID = Convert.ToInt32(reader["ProjectID"]),
                        ProjectName = reader["ProjectName"]?.ToString(),
                        ClientName = reader["ClientName"]?.ToString(),
                        Capacity = Convert.ToInt32(reader["Capacity"]),
                        StartDate = Convert.ToDateTime(reader["StartDate"]),
                        EndDate = Convert.ToDateTime(reader["EndDate"]),
                        ProjectStatus = reader["ProjectStatus"]?.ToString()
                    };
                }
            }
            catch (Exception ex)
            {
                throw;
            }

            return project;
        }
    }
}
