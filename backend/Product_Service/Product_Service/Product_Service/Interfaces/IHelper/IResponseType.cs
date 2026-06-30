using static Product_Service.Models.Helper.ResponseClass;

namespace Product_Service.Interfaces.IHelper
{
    public interface IResponseType
    {
        ApiResponse Success(string description, object data = null);
        ApiResponse Unauthorized(string description, object data = null);
        ApiResponse NotFound(string description, object data = null);
        ApiResponse Error(string description, object data = null);
        ApiResponse Conflict(string description, object data = null);
    }
}
