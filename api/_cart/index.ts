import api from ".."
import { IGetCartItemsResponse } from "./models/GetCartItems"
import { IGetCheckoutResponse } from "./models/GetCheckout"
import { Favorites } from "./models/GetFavorites"
import { IPatchClearCartResponse } from "./models/PatchClearCart"
import {
  IPatchRemoveCartItemPath,
  IPatchRemoveCartItemResponse,
} from "./models/PatchRemoveCartItem"
import {
  IPatchUpdateCartItemBody,
  IPatchUpdateCartItemPath,
  IPatchUpdateCartItemResponse,
} from "./models/PatchUpdateCartItem"
import {
  IPostToggleFavoriteBody,
  IPostToggleFavoriteResponse,
} from "./models/PostToggleFavorite"
import { IPostCartAddBody, IPostCartAddResponse } from "./models/PostCartAdd"
import { IPostMigrateCartBody } from "./models/PostMigrateCart"

const addToCart = async (body: Partial<IPostCartAddBody> = {}) => {
  const url = `/cart/add/`

  try {
    const { data } = await api.post<IPostCartAddResponse>(url, body)
    return data
  } catch (error) {
    throw error
  }
}

const getCartItems = async () => {
  const url = `/cart/view/`

  try {
    const { data } = await api.get<IGetCartItemsResponse>(url)
    return data
  } catch (error) {
    throw error
  }
}

const updateCartItemQuantity = async (
  { cartItemId }: IPatchUpdateCartItemPath,
  body: IPatchUpdateCartItemBody
) => {
  const url = `/cart/update/${cartItemId}/`

  try {
    const { data } = await api.patch<IPatchUpdateCartItemResponse>(url, body)
    return data
  } catch (error) {
    throw error
  }
}

const removeCartItem = async ({ cartItemId }: IPatchRemoveCartItemPath) => {
  const url = `/cart/remove/${cartItemId}/`

  try {
    const { data } = await api.patch<IPatchRemoveCartItemResponse>(url)
    return data
  } catch (error) {
    throw error
  }
}

const migrateCart = async (body: IPostMigrateCartBody) => {
  const url = `/cart/migrate-cart/`

  try {
    const { data } = await api.post<any>(url, body)
    return data
  } catch (error) {
    throw error
  }
}

const clearCart = async () => {
  const url = `/cart/remove-all/`

  try {
    const { data } = await api.patch<IPatchClearCartResponse>(url)
    return data
  } catch (error) {
    throw error
  }
}

const checkout = async () => {
  const url = `/cart/checkout/`

  try {
    const { data } = await api.get<IGetCheckoutResponse>(url)
    return data
  } catch (error) {
    throw error
  }
}

const getFavorites = async () => {
  const url = `/cart/saved-products/`

  try {
    const { data } = await api.get<Favorites>(url)
    return data
  } catch (error) {
    throw error
  }
}

const toggleFavorite = async (body: Partial<IPostToggleFavoriteBody>) => {
  const url = `/cart/saved-products/`

  try {
    const { data } = await api.post<IPostToggleFavoriteResponse>(url, body)
    return data
  } catch (error) {
    throw error
  }
}

const removeAllFavorites = async () => {
  const url = `/cart/saved-products/unsave-all/`

  try {
    const { data } = await api.post(url)
    return data
  } catch (error) {
    throw error
  }
}

export default {
  addToCart,
  getCartItems,
  updateCartItemQuantity,
  removeCartItem,
  migrateCart,
  clearCart,
  checkout,
  getFavorites,
  toggleFavorite,
  removeAllFavorites,
}
