import React from "react"
import ProductList from "./components/ProductList"
import Cart from "./components/Cart"
import "./styles.css"

function App() {

 return (
  <div>

   <header className="header">
    <h1>My Shop</h1>
   </header>

   <div className="container">

    <ProductList/>

    <Cart/>

   </div>

  </div>
 )
}

export default App