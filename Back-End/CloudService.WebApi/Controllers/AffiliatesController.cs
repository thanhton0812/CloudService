using CloudService.Application.DTOs.Affiliates;
using CloudService.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CloudService.WebApi.Controllers;

[ApiController]
[Route("api/affiliates")]
public class AffiliatesController(IAffiliateService service) : ControllerBase
{
    [HttpPost]
    [AllowAnonymous]
    public async Task<IActionResult> Create(CreateAffiliateDto request)
    {
        try
        {
            var id = await service.CreateAsync(request);
            return Ok(new { message = "Đăng ký Affiliate thành công.", id });
        }
        catch (ArgumentException ex) { return BadRequest(new { message = ex.Message }); }
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll() => Ok(await service.GetAllAsync());

    [HttpPatch("{id:int}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(int id, UpdateAffiliateStatusDto request)
    {
        try
        {
            if (!await service.UpdateStatusAsync(id, request)) return NotFound(new { message = "Không tìm thấy hồ sơ Affiliate." });
            return Ok(new { message = "Cập nhật trạng thái Affiliate thành công." });
        }
        catch (ArgumentException ex) { return BadRequest(new { message = ex.Message }); }
    }
}
