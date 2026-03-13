import React, {useEffect, useState} from "react"
import ProductCard from "./ProductCard"

const API = "http://backend-service:5000/api/products"

function ProductList(){

 const [products,setProducts] = useState([])

 useEffect(()=>{

  fetch(API)
  .then(res=>res.json())
  .then(data=>setProducts(data))

 },[])

 return(

  <div className="grid">

   {products.map(p => (

    <ProductCard key={p._id} product={p}/>

   ))}

  </div>

 )

}

export default ProductList