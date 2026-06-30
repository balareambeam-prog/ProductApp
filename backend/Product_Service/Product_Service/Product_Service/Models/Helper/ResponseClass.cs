namespace Product_Service.Models.Helper
{
    public class ResponseClass
    {
        public class ApiResponse
        {
            public int status_code { get; set; }
            public string? message { get; set; }
            public string? description { get; set; }
            public int total_item { get; set; }
            public object? data { get; set; }
        }
    }
}
