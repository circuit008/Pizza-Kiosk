import type { Pizza } from '../types';
import PizzaCard from './PizzaCard';

interface Props {
  pizzas: Pizza[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  onCustomize: (pizza: Pizza) => void;
}

export default function MenuView({ pizzas, selectedCategory, onCategoryChange, onCustomize }: Props) {
  const categories = ['All', 'Classic', 'Veggie', 'Meat'];
  const filtered = selectedCategory === 'All' ? pizzas : pizzas.filter(p => p.category === selectedCategory);

  return (
    <section className="menu-section">
      <div className="filters">
        {categories.map(cat => (
          <button key={cat} className={`filter ${selectedCategory === cat ? 'active' : ''}`} onClick={() => onCategoryChange(cat)}>
            {cat}
          </button>
        ))}
      </div>
      <div className="pizza-grid">
        {filtered.map(pizza => (
          <PizzaCard key={pizza.id} pizza={pizza} onCustomize={onCustomize} />
        ))}
      </div>
    </section>
  );
}