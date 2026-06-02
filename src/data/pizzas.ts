import type { Pizza } from '../types';

export const PIZZAS: Pizza[] = [
  {
    id: 'p1',
    name: 'Margherita Classic',
    description: 'Fresh mozzarella, tomato sauce, basil',
    basePrice: 12.99,
    emoji: '🍕',
    category: 'Classic',
    toppings: [
      { id: 't1', name: 'Extra Cheese', price: 1.50 },
      { id: 't2', name: 'Black Olives', price: 1.00 },
      { id: 't3', name: 'Mushrooms', price: 1.25 },
      { id: 't4', name: 'Pepperoni', price: 2.00 }
    ]
  },
  {
    id: 'p2',
    name: 'Veggie Supreme',
    description: 'Bell peppers, onions, mushrooms, tomatoes',
    basePrice: 14.99,
    emoji: '🥬',
    category: 'Veggie',
    toppings: [
      { id: 't5', name: 'Extra Cheese', price: 1.50 },
      { id: 't6', name: 'Jalapeños', price: 1.25 },
      { id: 't7', name: 'Spinach', price: 1.50 },
      { id: 't8', name: 'Garlic Sauce', price: 1.00 }
    ]
  },
  {
    id: 'p3',
    name: 'Meat Lover\'s',
    description: 'Pepperoni, sausage, bacon, ham',
    basePrice: 16.99,
    emoji: '🥩',
    category: 'Meat',
    toppings: [
      { id: 't9', name: 'Extra Cheese', price: 1.50 },
      { id: 't10', name: 'Extra Pepperoni', price: 2.00 },
      { id: 't11', name: 'Chili Flakes', price: 0.50 },
      { id: 't12', name: 'BBQ Drizzle', price: 1.25 }
    ]
  },
  {
    id: 'p4',
    name: 'Hawaiian Breeze',
    description: 'Ham, pineapple, mozzarella',
    basePrice: 13.99,
    emoji: '🍍',
    category: 'Classic',
    toppings: [
      { id: 't13', name: 'Extra Cheese', price: 1.50 },
      { id: 't14', name: 'Extra Pineapple', price: 1.50 },
      { id: 't15', name: 'Bacon Bits', price: 2.00 },
      { id: 't16', name: 'Sweet Chili', price: 1.00 }
    ]
  },
  {
    id: 'p5',
    name: 'Truffle Mushroom',
    description: 'Wild mushrooms, truffle oil, parmesan',
    basePrice: 18.99,
    emoji: '🍄',
    category: 'Veggie',
    toppings: [
      { id: 't17', name: 'Extra Cheese', price: 1.50 },
      { id: 't18', name: 'Garlic', price: 1.00 },
      { id: 't19', name: 'Arugula', price: 1.50 },
      { id: 't20', name: 'Balsamic Glaze', price: 1.25 }
    ]
  }
];