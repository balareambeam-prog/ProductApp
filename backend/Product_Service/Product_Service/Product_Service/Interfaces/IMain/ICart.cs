using static Product_Service.Models.Helper.ResponseClass;
using static Product_Service.Models.Main.CartModel;

namespace Product_Service.Interfaces.IMain
{
    public interface ICart
    {
        public Task<ApiResponse> GetCart(GetCartParam data);
        public Task<ApiResponse> AddToCart(GetCartDetailData data);
        public Task<ApiResponse> DeleteOneItem(DeleteOneItemParam data);
        public Task<ApiResponse> DeleteAllItem(DeleteAllItemParam data);
        public Task<ApiResponse> Checkout(CheckoutParam data);
    }
}
