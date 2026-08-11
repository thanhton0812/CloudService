using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using CloudService.Application.DTOs.Auth;
using CloudService.Application.Interfaces;

namespace CloudService.WebApi.Controllers
{
    [ApiController]
    [Route("api/admin/users")]
    [Authorize(Roles = "Admin")]
    public class AdminUsersController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AdminUsersController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpGet]
        public async Task<IActionResult> GetUsers()
        {
            var users = await _authService.GetUsersAsync();
            return Ok(users);
        }

        [HttpPost]
        public async Task<IActionResult> CreateUser(
            [FromBody] RegisterRequest request)
        {
            var result = await _authService.RegisterUserAsync(request);

            if (!result)
            {
                return BadRequest(new
                {
                    message = "Tên đăng nhập hoặc Email đã tồn tại."
                });
            }

            return Ok(new
            {
                message = "Tạo tài khoản thành công."
            });
        }
    }
}