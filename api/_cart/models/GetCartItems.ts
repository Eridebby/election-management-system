// response
export type Cart = IGetCartItemsResponse
export interface IGetCartItemsResponse {
  total_items: number;
  total_price: number;
  cart_items:  CartItem[];
}

export interface CartItem {
  id:             number;
  image:          string;
  product_name:   string;
  size_name:      string;
  quantity:       number;
  original_price: string;
  price:          string;
  size_id?: number
  product_id?: number
}
