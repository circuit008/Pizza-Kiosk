interface Props { orderNumber: string; total: number; onReset: () => void; }

export default function ConfirmationView({ orderNumber, total, onReset }: Props) {
  return (
    <section className="confirmation">
      <div className="success-icon">✅</div>
      <h2>Order Placed!</h2>
      <p>Your delicious pizza is being prepared. 🕒</p>
      <div className="receipt">
        <p><strong>Order #:</strong> {orderNumber}</p>
        <p><strong>Total Charged:</strong> ${total.toFixed(2)}</p>
      </div>
      <button className="new-order-btn" onClick={onReset}>Start New Order</button>
    </section>
  );
}