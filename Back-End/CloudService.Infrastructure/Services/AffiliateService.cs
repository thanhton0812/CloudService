using CloudService.Application.DTOs.Affiliates;
using CloudService.Application.Interfaces;
using CloudService.Domain.Entities;
using CloudService.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CloudService.Infrastructure.Services;

public class AffiliateService(ApplicationDbContext context) : IAffiliateService
{
    public async Task<int> CreateAsync(CreateAffiliateDto request)
    {
        if (string.IsNullOrWhiteSpace(request.FullName)) throw new ArgumentException("Vui lòng nhập họ tên.");
        if (string.IsNullOrWhiteSpace(request.Email)) throw new ArgumentException("Vui lòng nhập email.");
        if (string.IsNullOrWhiteSpace(request.Phone)) throw new ArgumentException("Vui lòng nhập số điện thoại.");

        var email = request.Email.Trim();
        if (await context.AffiliateApplications.AnyAsync(x => x.Email == email))
            throw new ArgumentException("Email này đã đăng ký Affiliate.");

        var affiliate = new AffiliateApplication
        {
            FullName = request.FullName.Trim(),
            Email = email,
            Phone = request.Phone.Trim(),
            WebsiteUrl = request.WebsiteUrl?.Trim(),
            Motivation = request.Motivation?.Trim(),
            Status = 0
        };

        context.AffiliateApplications.Add(affiliate);
        await context.SaveChangesAsync();
        return affiliate.Id;
    }

    public async Task<IReadOnlyList<AffiliateResponseDto>> GetAllAsync()
    {
        return await context.AffiliateApplications
            .AsNoTracking()
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new AffiliateResponseDto
            {
                Id = x.Id,
                FullName = x.FullName,
                Email = x.Email,
                Phone = x.Phone,
                WebsiteUrl = x.WebsiteUrl,
                Motivation = x.Motivation,
                Status = x.Status,
                CreatedAt = x.CreatedAt
            })
            .ToListAsync();
    }

    public async Task<bool> UpdateStatusAsync(int id, UpdateAffiliateStatusDto request)
    {
        if (request.Status is < 0 or > 3)
            throw new ArgumentException("Trạng thái Affiliate không hợp lệ.");

        var affiliate = await context.AffiliateApplications.FirstOrDefaultAsync(x => x.Id == id);
        if (affiliate is null) return false;

        affiliate.Status = request.Status;
        await context.SaveChangesAsync();
        return true;
    }
}
