require('dotenv').config()
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const productosRoutes = require("./src/routes/productosRouter");

app.use(express.json())

//Creación de rutas
app.get("/", (req,res)=>{
    res.send("Proyecto Microservicios");
});

app.use('/api/productos',productosRoutes)

app.use((req,res, next)=>{
    res.status(404).json({mensaje:"ruta no encontrada"});
});


app.listen(PORT, ()=>{
    console.log(`servidor escuchando en http://localhost:${PORT}`);
});