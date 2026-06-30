namespace Product_Service.Models.Main
{
    public class ProductModel
    {
        public class ProductData
        { 
            public int id { get; set; }
            public string item_code { get; set; }
            public string name { get; set; }
            public decimal price { get; set; }
            public string image { get; set; }
            public int? stock { get; set; }
        }

        public class GetProductDetailParam
        { 
            public int id { get; set; }
        }

        public class GetProductDetailData
        { 
            public int id { get; set; }
            public string item_code { get; set; }
            public string name { get; set; }
            public decimal price { get; set; }
            public string image { get; set; }
            public int? stock { get; set; }
        }
    }
}
