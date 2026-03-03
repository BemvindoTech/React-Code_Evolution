import React from 'react'
import { ActionButton } from './ActionButton'

export const Newsletter = () => {
    const handleSubscribe = () => {
        alert("Thanks you for subscribing");
        
    }
  return (
    <div>
        <h2>Subscribe to newsletter</h2>
        <ActionButton text="Subscribe" onClick={handleSubscribe}/>
    </div>
 )
}
