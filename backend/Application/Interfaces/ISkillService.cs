using System.Data;
using finalproject.Application.DTO;
using finalproject.Application.DTO.EmployeeDTO;
using finalproject.Application.DTO.SkillsDto;
using finalproject.Domian.Entities;
namespace finalproject.Application.Interfaces
{
    public interface ISkillService
    {
        Task<ResponseDto> AddSkillAsync(AddSkillDto dto);
        //Task<(int ResultCode, string ResultMessage)> AddSkillAsync(AddSkillDto dto);
        Task<ResponseDto> UpdateSkillAsync(UpdateSkillDto dto);
        Task<ResponseDto> DeleteSkillAsync(int SkillId);
        
        Task<List<Skill>> GetAllSkillsAsync();


    }
}

//{
//    Task<AddSkillDto> AddSkillAsync(AddSkillDto dto);
//    Task<object> UpdateSkillAsync(UpdateSkillDto dto);
//    Task<List<GetAllSkillsDto>> GetAllSkillsAsync(bool includeInactive = false);
//    Task<object> DeleteSkillAsync(int skillId);
//}


