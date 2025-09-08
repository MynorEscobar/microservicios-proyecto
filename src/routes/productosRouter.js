const express = require("express");
const route = express.Router();
const producto = require("../controllers/productosController");

route.get("/",producto.obtenerProductos);
route.get("/:id",producto.obtenerUnProducto);
route.post("/",producto.crearProducto);
route.put("/:id",producto.actualizarProducto);
route.delete("/:id",producto.eliminarProducto);

module.exports = route;