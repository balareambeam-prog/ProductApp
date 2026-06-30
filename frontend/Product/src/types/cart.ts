export interface CartItem {
    user_id: number;
    cart_data: CartItemDetail[];
}

export interface CartItemDetail {
    user_id: number;
    cart_id: number;
    cart_detail_id: number;
    product_id: number;
    name: string;
    image: string;
    price: number;
    qty: number;
    stock: number;
}