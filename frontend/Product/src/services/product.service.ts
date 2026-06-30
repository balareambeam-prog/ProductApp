import { api } from "../api/api";
import { Product } from "../types/product";
import { ProductDetail } from "../types/productDetail";
import { ApiResponse } from "../types/apiResponse";

class ProductService {
    async getProducts(): Promise<Product[]> {
        const response =
            await api.get<ApiResponse<Product[]>>(
                "/Product/GetProduct"
            );
        return response.data.data;
    }

    async getProductDetail(
        id: number
    ): Promise<ProductDetail> {

            console.log("========== id ==========", id);
        const response =
            await api.post<ApiResponse<ProductDetail>>(
                "/Product/GetProductDetailData",
                {
                    id
                }
            );

        return response.data.data;
    }
}

export default new ProductService();