namespace CloudService.Application.DTOs.OrderRequests;

public class UpdateOrderStatusDto
{
    public int Status { get; set; }
    public string? Notes { get; set; }
}
