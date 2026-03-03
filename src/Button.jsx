export const Button = () => {
    const handlelick = () => {
        alert("Button clicked")
        
    }

    return <button onClick={handlelick}>Click me</button>
  }