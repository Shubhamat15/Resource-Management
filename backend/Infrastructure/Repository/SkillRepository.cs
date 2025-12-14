using System.Data;
using finalproject.Application.DTO.SkillsDto;
using finalproject.Domian.Entities;
using finalproject.Domian.Interfaces;
using finalproject.Infrastructure.Database;
using finalproject.Helper;
using Microsoft.Data.SqlClient;
using Microsoft.Extensions.Logging;

namespace finalproject.Infrastructure.Repository
{
    public class SkillRepository : ISkillRepository
    {
        private readonly ISqlConnectionFactory _sqlConnectionFactory;
        private readonly ILogger<SkillRepository> _logger;

        public SkillRepository(
            ISqlConnectionFactory sqlConnectionFactory,
            ILogger<SkillRepository> logger)
        {
            _sqlConnectionFactory = sqlConnectionFactory;
            _logger = logger;
        }

        // --------------------------------------------------------------------
        // ADD SKILL
        // --------------------------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage)> AddSkillAsync(AddSkillDto dto)
        {
            try
            {
                _logger.LogInformation("Adding new skill: {SkillName}", dto.SkillName);

                using SqlConnection conn = _sqlConnectionFactory.CreateConnection();
                using SqlCommand cmd = new SqlCommand(StoredProcedures.AddSkill, conn);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@SkillName", dto.SkillName);
                cmd.Parameters.AddWithValue("@Description", string.IsNullOrEmpty(dto.Description) ? DBNull.Value : dto.Description);
                cmd.Parameters.AddWithValue("@IsActive", dto.IsActive);

                var rc = cmd.Parameters.Add("@ResultCode", SqlDbType.Int);
                rc.Direction = ParameterDirection.Output;

                var rm = cmd.Parameters.Add("@ResultMessage", SqlDbType.NVarChar, 400);
                rm.Direction = ParameterDirection.Output;

                await conn.OpenAsync();
                await cmd.ExecuteNonQueryAsync();

                int resultCode = (int)rc.Value;
                string resultMessage = rm.Value.ToString() ?? "";

                _logger.LogInformation("AddSkill completed. Code={Code}, Message={Message}", resultCode, resultMessage);

                return (resultCode, resultMessage);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // --------------------------------------------------------------------
        // UPDATE SKILL
        // --------------------------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage)> UpdateSkillAsync(UpdateSkillDto dto)
        {
            try
            {
                _logger.LogInformation("Updating skill ID: {SkillId}", dto.SkillId);

                using SqlConnection conn = _sqlConnectionFactory.CreateConnection();
                using SqlCommand cmd = new SqlCommand(StoredProcedures.UpdateSkill, conn);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@SkillId", dto.SkillId);
                cmd.Parameters.AddWithValue("@SkillName", dto.SkillName);
                cmd.Parameters.AddWithValue("@Description", string.IsNullOrEmpty(dto.Description) ? DBNull.Value : dto.Description);
                cmd.Parameters.AddWithValue("@IsActive", dto.IsActive);

                var rc = cmd.Parameters.Add("@ResultCode", SqlDbType.Int);
                rc.Direction = ParameterDirection.Output;

                var rm = cmd.Parameters.Add("@ResultMessage", SqlDbType.NVarChar, 400);
                rm.Direction = ParameterDirection.Output;

                await conn.OpenAsync();
                await cmd.ExecuteNonQueryAsync();

                int resultCode = (int)rc.Value;
                string resultMessage = rm.Value.ToString() ?? "";

                _logger.LogInformation("UpdateSkill completed. Code={Code}, Message={Message}", resultCode, resultMessage);

                return (resultCode, resultMessage);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // --------------------------------------------------------------------
        // DELETE SKILL
        // --------------------------------------------------------------------
        public async Task<(int ResultCode, string ResultMessage)> DeleteSkillAsync(int skillId)
        {
            try
            {
                _logger.LogWarning("Deleting skill ID: {SkillId}", skillId);

                using SqlConnection conn = _sqlConnectionFactory.CreateConnection();
                using SqlCommand cmd = new SqlCommand(StoredProcedures.DeleteSkill, conn);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@SkillId", skillId);

                var rc = cmd.Parameters.Add("@ResultCode", SqlDbType.Int);
                rc.Direction = ParameterDirection.Output;

                var rm = cmd.Parameters.Add("@ResultMessage", SqlDbType.NVarChar, 400);
                rm.Direction = ParameterDirection.Output;

                await conn.OpenAsync();
                await cmd.ExecuteNonQueryAsync();

                int resultCode = (int)rc.Value;
                string resultMessage = rm.Value.ToString() ?? "";

                _logger.LogInformation("DeleteSkill completed. Code={Code}, Message={Message}", resultCode, resultMessage);

                return (resultCode, resultMessage);
            }
            catch (Exception ex)
            {
                throw;
            }
        }

        // --------------------------------------------------------------------
        // GET ALL SKILLS
        // --------------------------------------------------------------------
        public async Task<List<Skill>> GetAllSkillsAsync()
        {
            try
            {
                _logger.LogInformation("Fetching all skills...");

                List<Skill> skills = new();

                using SqlConnection conn = _sqlConnectionFactory.CreateConnection();
                using SqlCommand cmd = new SqlCommand(StoredProcedures.GetAllSkills, conn)
                {
                    CommandType = CommandType.StoredProcedure
                };

                await conn.OpenAsync();
                using SqlDataReader reader = await cmd.ExecuteReaderAsync();

                while (await reader.ReadAsync())
                {
                    skills.Add(new Skill
                    {
                        SkillID = reader["SkillId"] != DBNull.Value ? Convert.ToInt32(reader["SkillId"]) : 0,
                        SkillName = reader["SkillName"]?.ToString(),
                        Description = reader["Description"]?.ToString(),
                        IsActive = reader["IsActive"] != DBNull.Value && Convert.ToBoolean(reader["IsActive"])
                    });
                }

                _logger.LogInformation("Total skills fetched: {Count}", skills.Count);

                return skills;
            }
            catch (Exception ex)
            {
                throw;
            }
        }
    }
}
