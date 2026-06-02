interface Props { cartCount: number; onViewChange: (view: 'menu' | 'cart') => void; }

export default function Header({ cartCount, onViewChange }: Props) {
  return (
    <header className="header">
      <h1 className="logo">🍕 Pizza Palace</h1>
      <nav className="nav">
        <button onClick={() => onViewChange('menu')}>Menu</button>
        <button className="cart-btn" onClick={() => onViewChange('cart')}>
          🛒 Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </button>
      </nav>
    </header>
  );
}