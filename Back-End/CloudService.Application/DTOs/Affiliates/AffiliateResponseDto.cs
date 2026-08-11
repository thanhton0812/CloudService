namespace CloudService.Application.DTOs.Affiliates;

public class AffiliateResponseDto
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? WebsiteUrl { get; set; }
    public string? Motivation { get; set; }
    public int Status { get; set; }
    public DateTime CreatedAt { get; set; }
}
