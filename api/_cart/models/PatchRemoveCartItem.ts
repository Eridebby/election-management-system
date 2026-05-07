// payload
export interface IPatchRemoveCartItemPath {
  cartItemId: number;
}

// response
export interface IPatchRemoveCartItemResponse {
  total_items:  number;
  total_price:  number;
  deleted_item: DeletedItem;
}

export interface DeletedItem {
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



// error
export interface IPatchRemoveCartItemError {
  error: string;
}
