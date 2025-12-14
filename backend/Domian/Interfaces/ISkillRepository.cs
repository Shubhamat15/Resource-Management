using System.Data;
using System.Threading.Tasks;
using finalproject.Application.DTO.SkillsDto;
using finalproject.Domian.Entities;

namespace finalproject.Domian.Interfaces
{
    public interface ISkillRepository
    {
        //    Task<(int Code, string Message)> AddSkillAsync(AddSkillDto dto);
        //    Task<(int Code, string Message)> UpdateSkillAsync(UpdateSkillDto dto);
        //    Task<List<Skill>> GetAllSkillsAsync(bool includeInactive = false);
        //    Task<(int Code, string Message)> DeleteSkillAsync(int skillId);
        //}
        Task<(int ResultCode, string ResultMessage)> AddSkillAsync(AddSkillDto dto);
        Task<(int ResultCode, string ResultMessage)> UpdateSkillAsync(UpdateSkillDto dto);
        Task<(int ResultCode, string ResultMessage)> DeleteSkillAsync(int skillId);
        Task<List<Skill>> GetAllSkillsAsync();
        //Task<DataTable> GetAllSkillsAsync();
    }
}
