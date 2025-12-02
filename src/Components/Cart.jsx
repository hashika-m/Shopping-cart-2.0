import React, { useEffect, useState } from 'react'
import './Cart.css'

export const Cart = ({ cart, setCart }) => {
  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [finalTotal, setFinalTotal] = useState(0);

  const incrementQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decrementQty = (id) => {
    const updated = cart
      .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter(item => item.quantity > 0);

    setCart(updated);
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
    // alert("Item removed");
  };

  // Calculate totals with discount
  useEffect(() => {
    const sub = cart.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );

    const disc = sub * 0.10; // 10% discount
    const final = sub - disc;

    setSubtotal(sub);
    setDiscount(disc);
    setFinalTotal(final);

  }, [cart]);

  return (
    <>
      <h1 className='cart-title'>Cart Products</h1>

      <div className='cart-container'>
        {cart.map(item => (
          <div className="cart-product" key={item.id}>
            <div className="img">
              <img src={item.image} alt="" />
            </div>

            <div className="card-product-details">
              <h3>{item.title}</h3>
              <p>Rs. {item.price}</p>

              <div className="quantity-box">
                <button onClick={() => decrementQty(item.id)} className='decrement-icon'>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => incrementQty(item.id)} className='increment-icon'>+</button>
              </div>

              <button className='cart-btn-remove' onClick={() => removeItem(item.id)}>
                Remove item
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Final Bill Section */}
      <div className="bill-section">
        <h3 className="bill-text">Subtotal: <strong>Rs. {subtotal.toFixed(2)}</strong></h3>
        <h3 className="bill-text">Discount (10%): <strong>- Rs. {discount.toFixed(2)}</strong></h3>
        <h2 className="final-total">Final Total: Rs. {finalTotal.toFixed(2)}</h2>
      </div>
    </>
  )
}
