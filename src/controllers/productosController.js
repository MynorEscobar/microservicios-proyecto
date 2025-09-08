const pool = require("../config/db");

exports.obtenerProductos = async (req, res) => {
  try {
    const [productos] = await pool.query("SELECT * FROM productos");
    res.json(productos);
  } catch (error) {
    console.error("Error al obtener productos", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

exports.obtenerUnProducto = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [producto] = await pool.query("SELECT * FROM productos WHERE id = ?", [id]);

    if (producto && producto.length > 0) {
      res.json(producto[0]);
    } else {
      res.status(404).json({ mensaje: "producto no encontrado" });
    }
  } catch (error) {
    console.error("Error al obtener productos", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

exports.crearProducto = async (req, res) => {
  try {
    const {nombre, descripcion, precio } = req.body;
    
    if (!nombre || !descripcion || !precio) {
      return res
        .status(400)
        .json({ mensaje: "Debe ingresar todos los campos requeridos para la producto" });
    }

    const [result] = await pool.query(
      "INSERT INTO productos (nombre, descripcion, precio) VALUES(?,?,?)",
      [nombre, descripcion, precio]
    );
    console.log(result)
    const newProducto = { id: result.insertId, nombre, descripcion, precio};

    res.status(201).json(newProducto);
  } catch (error) {
    console.error("Error al crear producto", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

exports.actualizarProducto = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const {nombre, descripcion, precio } = req.body;

    let query = "UPDATE productos SET ";
    const params = [];
    if (nombre) {
      query += "nombre = ?, ";
      params.push(nombre);
    }
    if (descripcion) {
      query += "descripcion = ?, ";
      params.push(descripcion);
    }
    if (precio) {
      query += "precio = ?, ";
      params.push(precio);
    }
    
    query = query.slice(0, -2);
    query += " WHERE id = ?";
    params.push(id);

    const [result] = await pool.query(query, params);

    if (result.affectedRows > 0) {
      const [productos] = await pool.query("SELECT * FROM productos WHERE id = ?", [
        id,
      ]);

      res.json(productos[0]);
    } else {
      res.status(404).json({ mensaje: "producto no encontrado" });
    }
  } catch (error) {
    console.error("Error al actualizar producto", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

exports.eliminarProducto = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [result] = await pool.query("DELETE FROM productos WHERE id = ?", [id]);

    if (result.affectedRows > 0) {
      res.status(204).send("dato eliminado");
    } else {
      res.status(404).json({ mensaje: "Producto no encontrado" });
    }
  } catch (error) {
    console.error("Error al eliminar producto", error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};
