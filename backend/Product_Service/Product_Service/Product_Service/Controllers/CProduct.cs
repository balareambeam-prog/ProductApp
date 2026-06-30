using Microsoft.AspNetCore.Mvc;
using Product_Service.Interfaces.IMain;
using static Product_Service.Models.Main.ProductModel;

namespace Product_Service.Controllers
{
    [Route("Product")]
    [ApiController]
    public class CProduct : Controller
    {
        private readonly IProduct _IProduct;
        public CProduct (IProduct IProduct)
        {
            _IProduct = IProduct;
        }

        [HttpGet]
        [Route("GetProduct")]

        public async Task<IActionResult> GetProduct()
        {
            return Ok(await _IProduct.GetProduct());
        }

        [HttpPost]
        [Route("GetProductDetailData")]

        public async Task<IActionResult> GetProductDetailData(GetProductDetailParam data)
        {
            return Ok(await _IProduct.GetProductDetailData(data));
        }

    }
}
