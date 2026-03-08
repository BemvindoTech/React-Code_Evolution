import React, { useState } from 'react'

export const UserProfile = () => {
    const [user,setUser] = useState({
        name : "Bruce Wayne",
        age: 30,
        email: "batman@justiceleague.com",
        address:{
            city: "New York",
            country: "USA"

        }
    })

    const updateNameAndAge = () =>{
        setUser({
            ...user,
            name: "Clara James",
            age : 23
        }
            )
    }
    const updateCity = () => {
        setUser({
            ...user,
            address:{
                ...user.address,
                city: "Boston"
            }
        })
    }

  return (
    <div>
        <h2>{user.name}</h2>
        <p>Age : {user.age}</p>
        <p>Email: {user.email} </p>
        <p>City: {user.address.city} </p>
        <p>Country: {user.address.country} </p>
        <button onClick={updateNameAndAge}>Update Name to Clara James and age to 23</button>
        <button onClick={updateCity}>Update city to Boston</button>
    </div>
  )
}
