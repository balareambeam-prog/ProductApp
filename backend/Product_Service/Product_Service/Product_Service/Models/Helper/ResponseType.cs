using Product_Service.Interfaces.IHelper;
using static Product_Service.Models.Helper.ResponseClass;

namespace Product_Service.Helper
{
    public class ResponseType : IResponseType
    {
        public ResponseType()
        {
        }
        public ApiResponse Success(string description, object data = null)
        {
            return new ApiResponse
            {
                status_code = 200,
                message = "Success",
                description = description,
                data = data
            };
        }
        public ApiResponse Unauthorized(string description, object data = null)
        {
            return new ApiResponse
            {
                status_code = 401,
                message = "Unauthorized",
                description = description,
                data = data
            };
        }
        public ApiResponse NotFound(string description, object data = null)
        {
            return new ApiResponse
            {
                status_code = 404,
                message = "Not Found",
                description = description,
                data = data
            };
        }
        public ApiResponse Error(string description, object data = null)
        {
            return new ApiResponse
            {
                status_code = 400,
                message = "Error",
                description = description,
                data = data
            };
        }
        public ApiResponse Conflict(string description, object data = null)
        {
            return new ApiResponse
            {
                status_code = 409,
                message = "Conflict",
                description = description,
                data = data
            };
        }
    }

}
