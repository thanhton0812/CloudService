namespace CloudService.Application.DTOs.Affiliates;

public class CreateAffiliateDto
{
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string? WebsiteUrl { get; set; }
    public string? Motivation { get; set; }
}
