import { useState, useEffect } from 'react';
import type { CartItem, ViewState, Pizza } from './types';
import Header from './components/Header.tsx';
import MenuView from './components/menuView.tsx';
import Customizer from './components/Customizer.tsx';
import CartView from './components/CartView.tsx';
import ConfirmationView from './components/ConfirmationView.tsx';
import { PIZZAS } from './data/pizzas.ts';
import './App.css';

const TAX_RATE = 0.10;

export default function App() {
  const [view, setView] = useState<ViewState>('menu');
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('pizza-cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [customizingPizza, setCustomizingPizza] = useState<Pizza | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [orderTotal, setOrderTotal] = useState(0);

  useEffect(() => {
    localStorage.setItem('pizza-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => 
        i.pizzaId === item.pizzaId && 
        i.size === item.size && 
        JSON.stringify(i.selectedToppings) === JSON.stringify(item.selectedToppings)
      );
      if (existing) {
        return prev.map(i => i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, id: crypto.randomUUID() }];
    });
    setCustomizingPizza(null);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item).filter(i => i.quantity > 0));
  };

  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.totalPrice * item.quantity, 0);
    const promoDiscount = discount > 0 ? subtotal * (discount / 100) : 0;
    const taxable = subtotal - promoDiscount;
    const tax = taxable * TAX_RATE;
    return { subtotal, promoDiscount, tax, total: taxable + tax };
  };

  const placeOrder = () => {
    const total = totals.total;
    setOrderNumber(`PP-${Math.floor(Math.random() * 9000 + 1000)}`);
    setOrderTotal(total);
    setCart([]);
    setView('confirmation');
    localStorage.removeItem('pizza-cart');
  };

  const totals = calculateTotals();

  return (
    <div className="kiosk">
      <Header cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} onViewChange={setView} />
      <main className="main-content">
        {view === 'menu' && !customizingPizza && (
          <MenuView
            pizzas={PIZZAS}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onCustomize={setCustomizingPizza}
          />
        )}
        {customizingPizza && (
          <Customizer pizza={customizingPizza} onAdd={addToCart} onCancel={() => setCustomizingPizza(null)} />
        )}
        {view === 'cart' && !customizingPizza && (
          <CartView
            cart={cart}
            totals={totals}
            promoCode={promoCode}
            onPromoChange={(code: string) => { setPromoCode(code); setDiscount(code.toUpperCase() === 'PIZZA10' ? 10 : 0); }}
            onUpdateQuantity={updateQuantity}
            onCheckout={placeOrder}
            onBack={() => setView('menu')}
          />
        )}
        {view === 'confirmation' && orderNumber && (
          <ConfirmationView orderNumber={orderNumber} total={orderTotal} onReset={() => { setOrderNumber(null); setOrderTotal(0); setView('menu'); setDiscount(0); setPromoCode(''); }} />
        )}
      </main>
    </div>
  );
}