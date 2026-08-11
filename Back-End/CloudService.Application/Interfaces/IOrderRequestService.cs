using CloudService.Application.DTOs.OrderRequests;

namespace CloudService.Application.Interfaces;

public interface IOrderRequestService
{
    Task<int> CreateAsync(CreateOrderRequestDto request);
    Task<IReadOnlyList<OrderRequestResponseDto>> GetAllAsync();
    Task<bool> UpdateStatusAsync(int id, UpdateOrderStatusDto request);
}
