export type Size = 'S' | 'M' | 'L';
export type Category = 'Classic' | 'Veggie' | 'Meat';
export type ViewState = 'menu' | 'cart' | 'confirmation';

export interface Topping {
  id: string;
  name: string;
  price: number;
}

export interface Pizza {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  emoji: string;
  category: Category;
  toppings: Topping[];
}

export interface CartItem {
  id: string;                // Unique cart entry ID
  pizzaId: string;
  name: string;
  emoji: string;
  size: Size;
  selectedToppings: string[]; // topping IDs
  basePrice: number;
  sizeAdjustment: number;
  toppingTotal: number;
  totalPrice: number;
  quantity: number;
}