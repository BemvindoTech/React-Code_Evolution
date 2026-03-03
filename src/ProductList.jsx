import React from 'react'

export const ProductList = () => {

    const products = [
        {
            id : 1,
            name : "Laptop",
            price : 1200,
        },
         {
            id : 2,
            name : "Phone",
            price : 380,
        },
         {
            id : 3,
            name : "Tablet",
            price : 877,
        },
    ]

    const productElement = products.filter((product)=> {return product.price > 500}).map((product, key)=>{
            return(
                <div key={key}>
                    <h3>{product.name}</h3>
                    <p>Price: ${product.price}</p>
                </div>
            )
        })
  return (
    <div>
        <h2>Our Products</h2>
        {productElement}
    </div>
  )
}
