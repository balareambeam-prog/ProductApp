using Dapper;
using Product_Service.Controllers;
using Product_Service.Interfaces.IHelper;
using Product_Service.Interfaces.IMain;
using System.Data.SqlClient;
using static Product_Service.Models.Helper.ResponseClass;
using static Product_Service.Models.Main.CartModel;

namespace Product_Service.Services
{
    public class CartService : ICart
    {
        private readonly IConfig _config;
        private readonly IResponseType _response;
        private readonly string connectionString;
        public CartService(IConfig IConfig, IResponseType response)
        {
            _config = IConfig;
            _response = response;
            connectionString = _config.GetConnectionString();
        }

        public async Task<ApiResponse> GetCart(GetCartParam data)
        {
            using (SqlConnection con = new SqlConnection(connectionString))
            {

                DynamicParameters parameters = new DynamicParameters(data);
                CartData CartData = new CartData();
                List<GetCartDetailData> List_cart = new List<GetCartDetailData>();
                string sql = $@"
SELECT c.id AS cart_id, cd.id AS cart_detail_id, c.user_id, cd.qty, p.item_code, p.name, p.price, p.stock, p.id AS product_id, p.image
FROM [dbo].[Cart] c
    JOIN [dbo].[CartDetail] cd ON c.id = cd.cart_id
    JOIN [dbo].[Product] p ON p.id = cd.product_id
WHERE c.user_id = @user_id
AND cd.is_delete = CAST('false' As bit)
AND cd.is_success = CAST('false' As bit)
ORDER BY c.id ASC";

                List_cart = (await con.QueryAsync<GetCartDetailData>(sql, parameters)).ToList();
                CartData.user_id = data.user_id;
                CartData.cart_data = List_cart;

                return _response.Success("Success GetProductData", CartData);
            }
        }

        public async Task<ApiResponse> AddToCart(GetCartDetailData data)
        {
            using (SqlConnection con = new SqlConnection(connectionString))
            {
                DynamicParameters parameters = new DynamicParameters(data);
                string sql = "";
                #region check stock


                //                sql = $@"
                //SELECT p.stock
                //FROM [dbo].[Product] p 
                //WHERE p.id = @product_id";

                //                int stock = (await con.QueryAsync<int>(sql, parameters)).FirstOrDefault()!;
                //                if (stock < data.qty) return _response.Error("Out of stock ", null);
                #endregion

                sql = $@"
SELECT id 
FROM [dbo].[Cart] 
WHERE user_id = @user_id";

                int? cart_id = (await con.QueryAsync<int?>(sql, parameters)).FirstOrDefault()!;
                if (cart_id is null)
                {
                    sql = $@"
INSERT INTO [dbo].[Cart] 
( [user_id] )
OUTPUT INSERTED.id
VALUES
(@user_id);";
                    cart_id = (await con.QueryAsync<int>(sql, parameters)).FirstOrDefault()!;
                    data.cart_id = cart_id;
                }

                data.cart_id = cart_id;

                #region check item in cart

                sql = $@"
SELECT cd.id AS cart_detail_id 
FROM [dbo].[CartDetail] cd
JOIN [dbo].[Cart] c ON cd.cart_id = c.id
WHERE c.user_id = @user_id 
AND cd.product_id = @product_id
AND cd.is_delete = CAST('false' AS bit)
AND cd.is_success = CAST('false' AS bit)";

                List<int>? cart_detail_id = (await con.QueryAsync<int>(sql, parameters)).ToList()!;
                #endregion

                if (cart_detail_id.Count() == 0)
                {

                    sql = $@"
INSERT INTO [dbo].[CartDetail]
    (cart_id, product_id, qty)
 OUTPUT INSERTED.id
 VALUES
    (@cart_id, @product_id, @qty)";

                    int id = (await con.QueryAsync<int>(sql, parameters)).FirstOrDefault()!;

                }
                else
                {
                    parameters.Add("cart_detail_id", cart_detail_id[0]);
                    sql = $@"
UPDATE [dbo].[CartDetail]
SET qty = (qty + @qty)
 OUTPUT INSERTED.id
WHERE id = @cart_detail_id;";

                    int id = (await con.QueryAsync<int>(sql, parameters)).FirstOrDefault()!;
                }
                return _response.Success("Success AddToCart", null!);
            }
        }

        public async Task<ApiResponse> DeleteOneItem(DeleteOneItemParam data)
        {
            string sql = "";
            int new_stock = 0;
            int stock = 0;
            int qty = 0;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                DynamicParameters parameters = new DynamicParameters(data);
                sql = $@"
SELECT p.stock
FROM [dbo].[Product] p 
WHERE p.id = @product_id

SELECT cd.qty
FROM [dbo].[CartDetail] cd
WHERE cd.id = @cart_detail_id";

                using (var multi = await con.QueryMultipleAsync(sql, parameters))
                {
                    stock = multi.ReadFirstOrDefault<int>();
                    qty = multi.ReadFirstOrDefault<int>();
                }

                new_stock = stock + qty;
                parameters.Add("new_stock", new_stock);

                sql = $@"
UPDATE [dbo].[CartDetail]
SET is_delete = CAST('true' as bit),
qty = 0
OUTPUT INSERTED.id
WHERE id = @cart_detail_id

UPDATE [dbo].[Product]
SET stock = @new_stock
OUTPUT INSERTED.id
WHERE id = @cart_detail_id;";

                using (var multi = await con.QueryMultipleAsync(sql, parameters))
                {
                    int id_update_cart = multi.ReadFirstOrDefault<int>();
                    int id_update_stock = multi.ReadFirstOrDefault<int>();
                }

                return _response.Success("Success DeleteOneItem");
            }
        }

        public async Task<ApiResponse> DeleteAllItem(DeleteAllItemParam data)
        {
            string sql = "";
            int new_stock = 0;
            int stock = 0;
            int qty = 0;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                DynamicParameters parameters = new DynamicParameters(data);
                List<GetCartDetailData> List_cart = new List<GetCartDetailData>();
                sql = $@"
SELECT c.id AS cart_id, cd.id AS cart_detail_id, c.user_id, cd.qty, p.item_code, p.name, p.price, p.stock, p.id AS product_id
FROM [dbo].[Cart] c
    JOIN [dbo].[CartDetail] cd ON c.id = cd.cart_id
    JOIN [dbo].[Product] p ON p.id = cd.product_id
WHERE c.user_id = @user_id
AND cd.is_delete = CAST('false' As bit)
ORDER BY c.id ASC";

                List_cart = (await con.QueryAsync<GetCartDetailData>(sql, parameters)).ToList();

                foreach (var item in List_cart)
                {
                    DynamicParameters parameters_detail = new DynamicParameters(data);
                    parameters_detail.Add("product_id", item.product_id);
                    parameters_detail.Add("cart_detail_id", item.cart_detail_id);

                    sql = $@"
SELECT p.stock
FROM [dbo].[Product] p 
WHERE p.id = @product_id

SELECT cd.qty
FROM [dbo].[CartDetail] cd
WHERE cd.id = @cart_detail_id";

                    using (var multi = await con.QueryMultipleAsync(sql, parameters_detail))
                    {
                        stock = multi.ReadFirstOrDefault<int>();
                        qty = multi.ReadFirstOrDefault<int>();
                    }

                    new_stock = stock + qty;
                    parameters_detail.Add("new_stock", new_stock);

                    sql = $@"
UPDATE [dbo].[CartDetail]
SET is_delete = CAST('true' as bit),
qty = 0
OUTPUT INSERTED.id
WHERE id = @cart_detail_id

UPDATE [dbo].[Product]
SET stock = @new_stock
OUTPUT INSERTED.id
WHERE id = @cart_detail_id;";

                    using (var multi = await con.QueryMultipleAsync(sql, parameters_detail))
                    {
                        int id_update_cart = multi.ReadFirstOrDefault<int>();
                        int id_update_stock = multi.ReadFirstOrDefault<int>();
                    }
                }

                return _response.Success("Success DeleteAllItem");
            }
        }

        public async Task<ApiResponse> Checkout(CheckoutParam data)
        {
            string sql = "";
            int new_stock = 0;
            int stock = 0;
            int qty = 0;

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                DynamicParameters parameters = new DynamicParameters(data);
                List<GetCartDetailData> List_cart = new List<GetCartDetailData>();

                foreach (var item in data.cart_data)
                {
                    DynamicParameters parameters_detail = new DynamicParameters(data);
                    parameters_detail.Add("product_id", item.product_id);
                    parameters_detail.Add("cart_detail_id", item.cart_detail_id);

                    sql = $@"
SELECT p.stock
FROM [dbo].[Product] p 
WHERE p.id = @product_id";

                    using (var multi = await con.QueryMultipleAsync(sql, parameters_detail))
                    {
                        stock = multi.ReadFirstOrDefault<int>();
                    }

                    new_stock = stock - item.qty;
                    parameters_detail.Add("new_stock", new_stock);

                    sql = $@"
UPDATE [dbo].[CartDetail]
SET is_success = CAST('true' as bit)
OUTPUT INSERTED.id
WHERE id = @cart_detail_id

UPDATE [dbo].[Product]
SET stock = @new_stock
OUTPUT INSERTED.id
WHERE id = @product_id;";

                    using (var multi = await con.QueryMultipleAsync(sql, parameters_detail))
                    {
                        int id_update_cart = multi.ReadFirstOrDefault<int>();
                        int id_update_stock = multi.ReadFirstOrDefault<int>();
                    }
                }

                return _response.Success("Success");
            }
        }
    }
}
