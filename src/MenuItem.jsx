import React from 'react'

export const MenuItem = ({name, price , onOrder}) => {
  return (
    <div>
        {name} - ${price} 
        <button onClick={() => onOrder(name,price)}>Order</button>
    </div>
  )
}
