const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const ProductRoutes = require("./routes/products")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://mongo:27017/ecommerce")

app.use("/api/products", ProductRoutes)

app.listen(5000, () => {
 console.log("Backend running on port 5000")
})