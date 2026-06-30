namespace Product_Service.Models.Main
{
    public class CartModel
    {
        public class GetCartParam
        {
            public int user_id { get; set; }
        }

        public class GetCartDetailData
        {
            public int? cart_id { get; set; }
            public int? cart_detail_id { get; set; }
            public int? product_id { get; set; }
            public int? user_id { get; set; }
            public string? item_code { get; set; }
            public string? name { get; set; }
            public int? price { get; set; }
            public int qty { get; set; } = 0;
            public int stock { get; set; } = 0;
            public string? image { get; set; }
        }

        public class CartData
        {
            public int user_id { get; set; }
            public List<GetCartDetailData> cart_data { get; set; }


        }

        public class DeleteOneItemParam
        {
            public int? product_id { get; set; }
            public int? cart_detail_id { get; set; }
        }

        public class DeleteAllItemParam
        {
            public int? user_id { get; set; }
        }

        public class CheckoutParam
        {
            public int? user_id { get; set; }
            public List<GetCartDetailData> cart_data { get; set; }
        }
    }
}
