using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.ApiExplorer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Product_Service.Helper;
using Product_Service.Interfaces.IHelper;
using Product_Service.Interfaces.IMain;
using Product_Service.Models.Helper;
using Product_Service.Services;

namespace SSC_USER_SERVICE
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            //// Load environment variables
            //DotNetEnv.Env.Load();

            // Add services to the container
            builder.Services.AddControllers();

            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            // Configure CORS
            const string CorsPolicyName = "ApplicationCors";
            builder.Services.AddCors(options =>
            {
                options.AddPolicy(CorsPolicyName, policy =>
                {
                    policy.AllowAnyOrigin()
                          .AllowAnyMethod()
                          .AllowAnyHeader();
                });
            });

            // Dependency Injection
            builder.Services.AddSingleton<IConfig, Config>();
            builder.Services.AddSingleton<IHttpContextAccessor, HttpContextAccessor>();
            builder.Services.AddSingleton<IResponseType, ResponseType>();

            builder.Services.AddScoped<IProduct, ProductService>();
            builder.Services.AddScoped<ICart, CartService>();

            var app = builder.Build();

            // Configure middleware pipeline
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseRouting();

            // Apply CORS
            app.UseCors(CorsPolicyName);

            // Add Content-Security-Policy header
            app.Use(async (ctx, next) =>
            {
                ctx.Response.Headers["Content-Security-Policy"] =
                    "default-src 'self'; " +
                    "script-src 'self'; " +
                    "style-src 'self' 'unsafe-inline'; " +
                    "img-src 'self' data:; " +
                    "font-src 'self' data:; " +
                    "connect-src 'self'; " +
                    "frame-ancestors 'self';";
                await next();
            });

            // Authorization middleware
            app.UseAuthorization();

            // Map endpoints
            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllers();
            });
            app.Run();
        }
    }
}