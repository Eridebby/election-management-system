import { Cart } from "@/api/_cart/models/GetCartItems"

export const inKobo = (amount: string | number) => {
  return Number(amount) * 100
}

export const emptyCart: Cart = {
  total_items: 0,
  total_price: 0,
  cart_items: [],
}


export function debounce<T extends (...args: any[]) => void>(func: T, wait: number): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null;

  return function (...args: Parameters<T>) {
    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

export default debounce;