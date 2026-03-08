import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export const ShoppingCart = () => {
    const [courses, setCourses]=useState([
        {name: "React course", price: 49.99, quantity: 0 },
        {name: "Vue course", price: 29.99, quantity: 0 }
    ])

    // const [totalItem, setTotalItem] = useState(0) 
    const [summary, setSummary] = useState({
        totalItem : 0,
        totalPrice: 0,
    }) 



    const handleAddToCart = (key,name) =>{
        setCourses(
            courses.map((course) => {
            if(course.name === name){
                return {...course, quantity: course.quantity+1}
            }
            return course
        })),
        console.log(courses[key].price);
        
        setSummary({...summary, totalItem:summary.totalItem+1, totalPrice: summary.totalPrice + courses[key].price})
    }

  return (
    <div>
        <ProductCart courses = {courses} addToCart={handleAddToCart} /> 
        <CartSumary summary={summary}/> 
    </div>
  )
}

export const ProductCart = ({courses,addToCart}) =>{
    return(
        <div>
        {courses.map((course, key)=>{
            return(
                <div key={key}>
                    <h3>{course.name}</h3>
                    <p>${course.price}</p>
                    <p>Quantity: {course.quantity}</p>
                    <button onClick={()=> addToCart(key,course.name)}>Add to cart</button>
                </div>
            )

        })}
        
    </div>
    )
}

export const CartSumary = ({summary}) =>{
    return(
        <div>
            <h3>Cart summary</h3>
            <p>Total item: {summary.totalItem}</p>
            <p>Total price: {summary.totalPrice}</p>
        </div>
    )

}