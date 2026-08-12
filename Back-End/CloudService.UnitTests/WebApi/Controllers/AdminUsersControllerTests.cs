using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Xunit;
using CloudService.Application.DTOs.Auth;
using CloudService.Application.Interfaces;
using CloudService.WebApi.Controllers;

namespace CloudService.UnitTests.WebApi.Controllers
{
    public class AdminUsersControllerTests
    {
        private class FakeAuthService : IAuthService
        {
            public Func<RegisterRequest, Task<bool>>? RegisterUserHandler { get; set; }

            public Task<AuthResponse?> LoginAsync(
                LoginRequest request,
                Action<string> setRefreshTokenCookie)
            {
                throw new NotImplementedException();
            }

            public Task<AuthResponse?> RefreshTokenAsync(
                string refreshToken,
                Action<string> setRefreshTokenCookie)
            {
                throw new NotImplementedException();
            }

            public Task<bool> LogoutAsync(string refreshToken)
            {
                throw new NotImplementedException();
            }

            public Task<bool> RegisterUserAsync(RegisterRequest request)
            {
                if (RegisterUserHandler != null)
                    return RegisterUserHandler(request);

                return Task.FromResult(true);
            }

            public Task<object> GetUsersAsync()
            {
                return Task.FromResult<object>(
                    new List<object>()
                );
            }
        }

        [Fact]
        public async Task CreateUser_Success_ReturnsOk()
        {
            var fakeService = new FakeAuthService
            {
                RegisterUserHandler = req => Task.FromResult(true)
            };

            var controller = new AdminUsersController(fakeService);

            var request = new RegisterRequest
            {
                Username = "adminuser",
                Password = "TestValKey1!",
                FullName = "Admin Account",
                Email = "admin@example.com",
                RoleId = 1
            };

            var result = await controller.CreateUser(request);

            var okResult = Assert.IsType<OkObjectResult>(result);

            Assert.NotNull(okResult.Value);
        }

        [Fact]
        public async Task CreateUser_DuplicateUser_ReturnsBadRequest()
        {
            var fakeService = new FakeAuthService
            {
                RegisterUserHandler = req => Task.FromResult(false)
            };

            var controller = new AdminUsersController(fakeService);

            var request = new RegisterRequest
            {
                Username = "existinguser",
                Password = "TestValKey1!",
                FullName = "Existing Account",
                Email = "existing@example.com",
                RoleId = 1
            };

            var result = await controller.CreateUser(request);

            var badRequestResult =
                Assert.IsType<BadRequestObjectResult>(result);

            Assert.NotNull(badRequestResult.Value);
        }
    }
}
