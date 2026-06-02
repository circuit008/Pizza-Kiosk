import { useState } from 'react';
import type { Pizza, Size, CartItem } from '../types';

interface Props {
  pizza: Pizza;
  onAdd: (item: CartItem) => void;
  onCancel: () => void;
}

const SIZE_PRICES: Record<Size, number> = { S: 0, M: 3, L: 6 };

export default function Customizer({ pizza, onAdd, onCancel }: Props) {
  const [size, setSize] = useState<Size>('M');
  const [toppings, setToppings] = useState<string[]>([]);

  const toggleTopping = (id: string) => {
    setToppings(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const toppingTotal = toppings.reduce((sum, id) => sum + (pizza.toppings.find(t => t.id === id)?.price || 0), 0);
  const totalPrice = pizza.basePrice + SIZE_PRICES[size] + toppingTotal;

  const handleAdd = () => {
    onAdd({
      id: Date.now().toString(),
      pizzaId: pizza.id,
      name: pizza.name,
      emoji: pizza.emoji,
      size,
      selectedToppings: toppings,
      basePrice: pizza.basePrice,
      sizeAdjustment: SIZE_PRICES[size],
      toppingTotal,
      totalPrice,
      quantity: 1
    });
  };

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="customizer" onClick={e => e.stopPropagation()}>
        <h2>Customize {pizza.emoji} {pizza.name}</h2>
        
        <fieldset>
          <legend>Size</legend>
          <div className="size-options">
            {(['S', 'M', 'L'] as Size[]).map(s => (
              <button key={s} className={`size-btn ${size === s ? 'active' : ''}`} onClick={() => setSize(s)}>
                {s === 'S' ? 'Small' : s === 'M' ? 'Medium' : 'Large'} ({SIZE_PRICES[s] === 0 ? 'Base' : `+$${SIZE_PRICES[s]}`})
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Toppings (+${toppings.reduce((sum, id) => sum + (pizza.toppings.find(t => t.id === id)?.price || 0), 0).toFixed(2)})</legend>
          <div className="topping-list">
            {pizza.toppings.slice(0, 4).map(t => (
              <label key={t.id} className="topping-item">
                <input type="checkbox" checked={toppings.includes(t.id)} onChange={() => toggleTopping(t.id)} />
                {t.name} (+${t.price.toFixed(2)})
              </label>
            ))}
          </div>
        </fieldset>

        <div className="customizer-footer">
          <span className="live-price">Total: ${totalPrice.toFixed(2)}</span>
          <div className="actions">
            <button className="cancel-btn" onClick={onCancel}>Cancel</button>
            <button className="confirm-btn" onClick={handleAdd}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}