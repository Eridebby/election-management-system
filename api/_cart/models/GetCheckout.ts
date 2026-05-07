// response
export interface IGetCheckoutResponse {
  user:             User;
  merchants:        any[];
  total_items:      number;
  total_price:      number;
  discount:         number;
  vat:              number;
  total_weight:     number;
  final_price:      number;
  shipping_fee:     number;
  handling_charges: number;
  cart_items:       CartItem[];
}

export interface CartItem {
  id:                   number;
  product_is_available: boolean;
  size_is_available:    boolean;
  image:                string;
  product_name:         string;
  size_name:            string;
  quantity:             number;
  price:                string;
  vat:                  string;
  price_after_vat:      string;
  removed:              boolean;
}

export interface User {
  id:      number;
  name:    string;
  state:   string;
  country: string;
  address: string;
}
