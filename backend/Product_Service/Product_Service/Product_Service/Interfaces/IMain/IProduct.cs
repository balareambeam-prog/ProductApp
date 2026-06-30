using static Product_Service.Models.Helper.ResponseClass;
using static Product_Service.Models.Main.ProductModel;

namespace Product_Service.Interfaces.IMain
{
    public interface IProduct
    {
        public Task<ApiResponse> GetProduct();
        public Task<ApiResponse> GetProductDetailData(GetProductDetailParam data);
    }
}
