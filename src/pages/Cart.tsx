import React from 'react'
import './Cart.css'

const Cart: React.FC = () => {
  return (
    <div className="cart-page">
      <div className="container">
        <h1>Votre Panier</h1>
        <p>Votre panier est actuellement vide.</p>
      </div>
    </div>
  )
}

export default Cart