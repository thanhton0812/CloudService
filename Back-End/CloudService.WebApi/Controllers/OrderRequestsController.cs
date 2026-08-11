using CloudService.Application.DTOs.OrderRequests;
using CloudService.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CloudService.WebApi.Controllers;

[ApiController]
[Route("api/order-requests")]
public class OrderRequestsController(IOrderRequestService service) : ControllerBase
{
    [HttpPost]
    [AllowAnonymous]
    public async Task<IActionResult> Create(CreateOrderRequestDto request)
    {
        try
        {
            var id = await service.CreateAsync(request);
            return Ok(new { message = "Đăng ký dịch vụ thành công.", id });
        }
        catch (ArgumentException ex) { return BadRequest(new { message = ex.Message }); }
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetAll() => Ok(await service.GetAllAsync());

    [HttpPatch("{id:int}/status")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> UpdateStatus(int id, UpdateOrderStatusDto request)
    {
        try
        {
            if (!await service.UpdateStatusAsync(id, request)) return NotFound(new { message = "Không tìm thấy đơn hàng." });
            return Ok(new { message = "Cập nhật trạng thái đơn hàng thành công." });
        }
        catch (ArgumentException ex) { return BadRequest(new { message = ex.Message }); }
    }
}
