import React from 'react'
import { ActionButton } from './ActionButton'
export const Contact = () => {
    const handleContact = () =>{
        alert("Sending message")
    }
  return (
    <div>
        <h2>Contact us</h2>
        <ActionButton text="Send message" onClick={handleContact}/>
    </div>
  )
}
