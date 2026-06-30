using Product_Service.Interfaces.IHelper;

namespace Product_Service.Models.Helper
{
    public class Config : IConfig
    {
        private IConfigurationRoot _config { get; set; }
        public Config()
        {
            IConfigurationBuilder IConfigurationBuilder = new ConfigurationBuilder()
               .SetBasePath(Directory.GetCurrentDirectory())
               .AddJsonFile("appsettings.json", optional: true, reloadOnChange: false);
            _config = IConfigurationBuilder.Build();
        }

        public string GetConnectionString()
        {
            return _config.GetSection("ConnectionStrings:Product")!.Value!.ToString()!;
        }
    }
}
