// payload
export interface IPatchUpdateCartItemBody {
  quantity: number;
}

export interface IPatchUpdateCartItemPath {
  cartItemId: number;
}

// response
export interface IPatchUpdateCartItemResponse {
  total_items: number;
  total_price: number;
  cart_item:   CartItem;
}

export interface CartItem {
  id:             number;
  product_id:     number;
  size_id:        number;
  image:          string;
  product_name:   string;
  size_name:      string;
  quantity:       number;
  original_price: string;
  price:          string;
}
