namespace CloudService.Application.DTOs.OrderRequests;

public class CreateOrderRequestDto
{
    public int PlanPriceId { get; set; }
    public string CustomerName { get; set; } = string.Empty;
    public string CustomerEmail { get; set; } = string.Empty;
    public string CustomerPhone { get; set; } = string.Empty;
    public string? CompanyName { get; set; }
    public string? Notes { get; set; }
}
