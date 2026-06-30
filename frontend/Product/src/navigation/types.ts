import { Product } from "../types/product";

export type RootStackParamList = {
  ProductList: undefined;
  ProductDetail: {
    id: number;
  };
  Cart: {
    user_id: number;
  };
};