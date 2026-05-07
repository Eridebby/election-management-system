// payload
export interface IPostMigrateCartBody {
  cart_items: CartItem[];
}

export interface CartItem {
  product_id: number;
  size_id:    number;
  quantity:   number;
}

// response

// error
export interface IPostMigrateCartError {
  cart_items: CartItem[];
}

export interface IPostMigrateCartErrorCartItem {
  size_id: string[];
}
