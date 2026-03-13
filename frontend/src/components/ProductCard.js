import React from "react"

function ProductCard({product}){

 const addToCart = () => {

  let cart = JSON.parse(localStorage.getItem("cart") || "[]")

  cart.push(product)

  localStorage.setItem("cart",JSON.stringify(cart))

  alert("Added to cart")

 }

 return(

  <div className="card">

   <img src={product.image} alt={product.name}/>

   <h3>{product.name}</h3>

   <p>${product.price}</p>

   <button onClick={addToCart}>Add to Cart</button>

  </div>

 )

}

export default ProductCard