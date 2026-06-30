import { api } from "../api/api";
import { ApiResponse } from "../types/apiResponse";
import { CartItem } from "../types/cart";

class CartService {

    async getCart(user_id: number): Promise<CartItem> {
        const response =
            await api.post<ApiResponse<CartItem>>("/Cart/GetCart", {user_id});
        return response.data.data;
    }

    async addToCart(data: {
        user_id: number;
        cart_id: number;
        product_id: number;
        name: string;
        price: number;
        qty: number;
        image: string;
        stock: number;
    }) {
        const response = await api.post("/Cart/AddToCart", data);
        return response.data;
    }

    async DeleteAllItem(data: {user_id: number;}) {

        const response = await api.post("/Cart/DeleteAllItem", data);
        return response.data;
    }

    async DeleteItem(data: { 
        roduct_id: number; 
        cart_detail_id: number;
    }) {
        const response = await api.post( "/Cart/DeleteOneItem", data);
        return response.data;
    }

    async Checkout(data: {
        user_id: number;
        cart_data: {
            product_id: number;
            cart_detail_id: number;
            qty: number;
        }[];
    }) {
        const response = await api.post("/Cart/Checkout", data);
        return response.data;
    }
}

export default new CartService();