import type { Pizza } from '../types';

interface Props { pizza: Pizza; onCustomize: (pizza: Pizza) => void; }

export default function PizzaCard({ pizza, onCustomize }: Props) {
  return (
    <article className="pizza-card">
      <div className="pizza-emoji">{pizza.emoji}</div>
      <h3>{pizza.name}</h3>
      <p className="desc">{pizza.description}</p>
      <div className="price">From ${pizza.basePrice.toFixed(2)}</div>
      <button className="add-btn" onClick={() => onCustomize(pizza)}>Add to Order</button>
    </article>
  );
}