import React from 'react'

export const CustumButtom = ({text}) => {
    const handleClick = (e) => {
        console.log("Clicked element", e.target)
        console.log("Click coordinate:", e.clientX,e.clientY);
        console.log(`You clicked ${text}`);
        
        
        
        
    };
  return (
    <>
    <button onClick={handleClick}>{text}</button>
  </> 
  )
  
};
