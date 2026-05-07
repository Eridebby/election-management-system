// response
export type Favorites = IGetFavoritesResponse[]
export interface IGetFavoritesResponse {
  id:       number;
  product:  Product;
  size:     Size;
  is_saved: boolean;
}

export interface Product {
  id:           number;
  name:         string;
  description:  string;
  image_url:    string;
  draft:        boolean;
  is_available: boolean;
  merchant:     Merchant;
}

export interface Merchant {
  shop_name:   string;
  merchant_id: string;
}

export interface Size {
  id:           number;
  size:         string;
  price:        string;
  in_stock:     number;
  is_available: boolean;
}
