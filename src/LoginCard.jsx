import React, { useState } from 'react'

export const LoginCard = () => {
    const [isLogin, setIsLogin] = useState(false)
    const [name, setName] = useState("")

    const handleChange = (e) =>{
        setName(e.target.value)
    }
  return (
    <div>
    <label htmlFor="name">Name</label>    
    <input type="text" name='name' placeholder='your name' value={name} onChange={handleChange} />
    <button onClick={()=>setIsLogin(!isLogin)}>{ isLogin ? "Logout" : "Login" }</button>
    {name}
    </div>
  )
}
