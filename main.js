const express = require("express");
const app = express();

const productRoutes = require("./routes/products.js");

app.use(express.json());

app.use("/api/products", productRoutes);

app.listen(3000, () => {
  console.log("Server is running!");
});
