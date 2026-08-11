using CloudService.Application.DTOs.OrderRequests;
using CloudService.Application.Interfaces;
using CloudService.Domain.Entities;
using CloudService.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace CloudService.Infrastructure.Services;

public class OrderRequestService(ApplicationDbContext context) : IOrderRequestService
{
    public async Task<int> CreateAsync(CreateOrderRequestDto request)
    {
        Validate(request);

        if (!await context.PlanPrices.AnyAsync(x => x.Id == request.PlanPriceId))
            throw new ArgumentException("Gói giá dịch vụ không tồn tại.");

        var order = new OrderRequest
        {
            PlanPriceId = request.PlanPriceId,
            CustomerName = request.CustomerName.Trim(),
            CustomerEmail = request.CustomerEmail.Trim(),
            CustomerPhone = request.CustomerPhone.Trim(),
            CompanyName = request.CompanyName?.Trim(),
            Notes = request.Notes?.Trim(),
            Status = 0
        };

        context.OrderRequests.Add(order);
        await context.SaveChangesAsync();
        return order.Id;
    }

    public async Task<IReadOnlyList<OrderRequestResponseDto>> GetAllAsync()
    {
        return await context.OrderRequests
            .AsNoTracking()
            .OrderByDescending(x => x.CreatedAt)
            .Select(x => new OrderRequestResponseDto
            {
                Id = x.Id,
                PlanPriceId = x.PlanPriceId,
                CustomerName = x.CustomerName,
                CustomerEmail = x.CustomerEmail,
                CustomerPhone = x.CustomerPhone,
                CompanyName = x.CompanyName,
                Status = x.Status,
                Notes = x.Notes,
                CreatedAt = x.CreatedAt
            })
            .ToListAsync();
    }

    public async Task<bool> UpdateStatusAsync(int id, UpdateOrderStatusDto request)
    {
        if (request.Status is < 0 or > 3)
            throw new ArgumentException("Trạng thái đơn hàng không hợp lệ.");

        var order = await context.OrderRequests.FirstOrDefaultAsync(x => x.Id == id);
        if (order is null) return false;

        order.Status = request.Status;
        if (request.Notes is not null) order.Notes = request.Notes.Trim();
        await context.SaveChangesAsync();
        return true;
    }

    private static void Validate(CreateOrderRequestDto request)
    {
        if (request.PlanPriceId <= 0) throw new ArgumentException("PlanPriceId không hợp lệ.");
        if (string.IsNullOrWhiteSpace(request.CustomerName)) throw new ArgumentException("Vui lòng nhập họ tên khách hàng.");
        if (string.IsNullOrWhiteSpace(request.CustomerEmail)) throw new ArgumentException("Vui lòng nhập email khách hàng.");
        if (string.IsNullOrWhiteSpace(request.CustomerPhone)) throw new ArgumentException("Vui lòng nhập số điện thoại khách hàng.");
    }
}
