
import type { CartItem } from '../types';

interface Props {
  cart: CartItem[];
  totals: { subtotal: number; promoDiscount: number; tax: number; total: number };
  promoCode: string;
  onPromoChange: (code: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
  onBack: () => void;
}

export default function CartView({ cart, totals, promoCode, onPromoChange, onUpdateQuantity, onCheckout, onBack }: Props) {
  if (cart.length === 0) {
    return (
      <section className="cart-section empty">
        <h2>Your cart is hungry 🍽️</h2>
        <p>Add some delicious pizza to get started!</p>
        <button onClick={onBack}>Back to Menu</button>
      </section>
    );
  }

  return (
    <section className="cart-section">
      <h2>Your Order 🛒</h2>
      <ul className="cart-list">
        {cart.map(item => (
          <li key={item.id} className="cart-item">
            <span className="emoji">{item.emoji}</span>
            <div className="details">
              <strong>{item.name}</strong>
              <span>Size: {item.size} | Toppings: {item.selectedToppings.length > 0 ? 'Yes' : 'None'}</span>
            </div>
            <div className="controls">
              <button onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
            </div>
            <span className="price">${(item.totalPrice * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <div className="promo">
          <input type="text" placeholder="Promo code (e.g. PIZZA10)" value={promoCode} onChange={e => onPromoChange(e.target.value)} />
          {totals.promoDiscount > 0 && <span className="discount">10% OFF Applied!</span>}
        </div>
        <div className="totals">
          <div>Subtotal: <span>${totals.subtotal.toFixed(2)}</span></div>
          {totals.promoDiscount > 0 && <div className="discount-row">Discount: <span>-${totals.promoDiscount.toFixed(2)}</span></div>}
          <div>Tax (10%): <span>${totals.tax.toFixed(2)}</span></div>
          <div className="grand-total">Total: <span>${totals.total.toFixed(2)}</span></div>
        </div>
        <button className="checkout-btn" onClick={onCheckout}>Place Order 🍕</button>
      </div>
    </section>
  );
}