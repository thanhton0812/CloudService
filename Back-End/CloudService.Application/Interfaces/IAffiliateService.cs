using CloudService.Application.DTOs.Affiliates;

namespace CloudService.Application.Interfaces;

public interface IAffiliateService
{
    Task<int> CreateAsync(CreateAffiliateDto request);
    Task<IReadOnlyList<AffiliateResponseDto>> GetAllAsync();
    Task<bool> UpdateStatusAsync(int id, UpdateAffiliateStatusDto request);
}
