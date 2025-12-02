import React from 'react'
import './Header.css'
import {Link} from 'react-router-dom'

export const Header = ({cart}) => {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  return (
    <div className='navbar'>
        <div className="logo">Shopping Cart</div>
        <ul>
            <li>
                <Link to={'/'}>Home</Link>
            </li>
            <li>
                <Link to={'/Cart'}>
                {/* <span className='cart-count'>{cart.length}</span> */}
                <span className='cart-count'>{totalItems}</span>
                View Cart</Link>
            </li>
        </ul>
        </div>
  )
}
