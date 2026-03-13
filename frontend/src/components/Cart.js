import React, {useEffect, useState} from "react"

function Cart(){

 const [cart,setCart] = useState([])

 useEffect(()=>{

  const data = JSON.parse(localStorage.getItem("cart") || "[]")

  setCart(data)

 },[])

 const total = cart.reduce((sum,item)=>sum+item.price,0)

 return(

  <div className="cart">

   <h2>Cart Summary</h2>

   {cart.map((item,i)=>(
    <p key={i}>{item.name} - ${item.price}</p>
   ))}

   <h3>Total: ${total}</h3>

   <button>Checkout</button>

  </div>

 )

}

export default Cart