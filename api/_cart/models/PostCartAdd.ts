// payload
export interface IPostCartAddBody {
  product_id: number;
  size_id:    number;
  quantity:   number;
}

// response
export interface IPostCartAddResponse {
  total_price: number;
  total_items: number;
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
