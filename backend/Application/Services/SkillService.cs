using finalproject.Application.DTO;

using finalproject.Application.DTO.SkillsDto;

using finalproject.Application.Interfaces;

using finalproject.Domian.Entities;

using finalproject.Domian.Interfaces;

using Microsoft.Extensions.Logging;

namespace finalproject.Application.Services

{

    public class SkillService : ISkillService

    {

        private readonly ISkillRepository _skillRepository;

        private readonly ILogger<SkillService> _logger;

        public SkillService(

            ISkillRepository skillRepository,

            ILogger<SkillService> logger)

        {

            _skillRepository = skillRepository;

            _logger = logger;

        }

        // --------------------------------------------------------------------

        // ADD SKILL

        // --------------------------------------------------------------------

        public async Task<ResponseDto> AddSkillAsync(AddSkillDto dto)

        {

            try

            {

                _logger.LogInformation("SkillService - Adding new skill: {SkillName}", dto.SkillName);

                // Call repository

                var result = await _skillRepository.AddSkillAsync(dto);

                // Build response

                return new ResponseDto

                {

                    ResultCode = result.ResultCode,

                    ResultMessage = result.ResultMessage

                };

            }

            catch (Exception ex)

            {

                throw;

            }

        }

        // --------------------------------------------------------------------

        // UPDATE SKILL

        // --------------------------------------------------------------------

        public async Task<ResponseDto> UpdateSkillAsync(UpdateSkillDto dto)

        {

            try

            {

                _logger.LogInformation("SkillService - Updating skill ID: {SkillId}", dto.SkillId);

                var result = await _skillRepository.UpdateSkillAsync(dto);

                return new ResponseDto

                {

                    ResultCode = result.ResultCode,

                    ResultMessage = result.ResultMessage

                };

            }

            catch (Exception ex)

            {

                throw;

            }

        }

        // --------------------------------------------------------------------

        // DELETE SKILL

        // --------------------------------------------------------------------

        public async Task<ResponseDto> DeleteSkillAsync(int SkillId)

        {

            try

            {

                _logger.LogWarning("SkillService - Deleting skill ID: {SkillId}", SkillId);

                var result = await _skillRepository.DeleteSkillAsync(SkillId);

                return new ResponseDto

                {

                    ResultCode = result.ResultCode,

                    ResultMessage = result.ResultMessage

                };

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

                _logger.LogInformation("SkillService - Fetching all skills...");

                return await _skillRepository.GetAllSkillsAsync();

            }

            catch (Exception ex)

            {

                throw;

            }

        }

    }

}

