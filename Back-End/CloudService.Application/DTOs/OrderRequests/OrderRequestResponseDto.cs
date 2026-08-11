namespace CloudService.Application.DTOs.OrderRequests;

public class OrderRequestResponseDto
{
    public int Id { get; set; }
    public int PlanPriceId { get; set; }
    public string CustomerName { get; set; } = string.Empty;
    public string CustomerEmail { get; set; } = string.Empty;
    public string CustomerPhone { get; set; } = string.Empty;
    public string? CompanyName { get; set; }
    public int Status { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
}
