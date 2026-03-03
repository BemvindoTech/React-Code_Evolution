import React from 'react'
import { MenuItem } from './MenuItem'

export const Menu = () => {
    const handleOrder = (itemName, itemPrice) =>{
        alert(`You ordered: ${itemName} for ${itemPrice}`)
    }
    
  return (
    <div>
        <MenuItem name="pizza" price={12} onOrder={handleOrder} />
        <MenuItem name="Burger" price={8} onOrder={handleOrder} />
        <MenuItem name="Salad" price={6} onOrder={handleOrder} />
    </div>
  )
}
