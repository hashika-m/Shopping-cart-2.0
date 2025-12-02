import React from 'react'
import './Product.css'

export const Product = ({product, cart, setCart}) => {

  const name = product.title.length > 20 ? product.title.substring(0,27)+'...' : product.title

  const addCart = () => {
    const exist = cart.find(item => item.id === product.id);

    if (exist) {
      // Increase quantity
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      // First time item added
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    alert(product.title + ' is added to cart');
  };

  const removeCart = () => {
    setCart(cart.filter((c) => c.id !== product.id));
    alert('Do you want to remove ' + product.title + ' from cart?');
  };

  const isInCart = cart.some(c => c.id === product.id);

  return (
    <div className='product'>
      <div className="img">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="details">
        <h3>{name}</h3>
        <p>Price Rs:{product.price}</p>

        {isInCart ?
          <button className='btn-remove' onClick={removeCart}>Remove from cart</button>
          :
          <button onClick={addCart}>Add to cart</button>
        }
      </div>
    </div>
  )
}