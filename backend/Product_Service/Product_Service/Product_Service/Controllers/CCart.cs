using Microsoft.AspNetCore.Mvc;
using Product_Service.Interfaces.IMain;
using static Product_Service.Models.Main.CartModel;

namespace Product_Service.Controllers
{
    [Route("Cart")]
    [ApiController]
    public class Cart : Controller
    {
        private readonly ICart _ICart;
        public Cart(ICart ICart)
        {
            _ICart = ICart;
        }

        [HttpPost]
        [Route("GetCart")]

        public async Task<IActionResult> GetCart(GetCartParam data)
        {
            return Ok(await _ICart.GetCart(data));
        }

        [HttpPost]
        [Route("AddToCart")]

        public async Task<IActionResult> AddToCart(GetCartDetailData data)
        {
            return Ok(await _ICart.AddToCart(data));
        }

        [HttpPost]
        [Route("DeleteOneItem")]

        public async Task<IActionResult> DeleteOneItem(DeleteOneItemParam data)
        {
            return Ok(await _ICart.DeleteOneItem(data));
        }

        [HttpPost]
        [Route("DeleteAllItem")]

        public async Task<IActionResult> DeleteAllItem(DeleteAllItemParam data)
        {
            return Ok(await _ICart.DeleteAllItem(data));
        }

        [HttpPost]
        [Route("Checkout")]

        public async Task<IActionResult> Checkout(CheckoutParam data)
        {
            return Ok(await _ICart.Checkout(data));
        }
    }
}
