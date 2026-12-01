const Producto = require('../models/producto');

// CREATE: se crear un producto nuevo
const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, categoria, precio, stock, disponible } = req.body;

    const producto = await Producto.create({
      nombre,
      descripcion,
      categoria,
      precio,
      stock,
      disponible,
      usuario_id: req.usuario.id,
    });

    return res.status(201).json({
      mensaje: 'Producto creado correctamente',
      producto,
    });
  } catch (error) {
    return res.status(400).json({ mensaje: 'Error al crear producto', error: error.message });
  }
};

// READ (todos): GET traera todos los productos que tenemos
const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.find().populate('usuario_id', 'nombre email');
    return res.status(200).json(productos);
  } catch (error) {
    return res.status(500).json({ mensaje: 'Error al obtener productos', error: error.message });
  }
};

// READ (uno por ID): GET traera los productos mediante su ID
const obtenerProductoPorId = async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id).populate('usuario_id', 'nombre email');
    if (!producto) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }
    return res.status(200).json(producto);
  } catch (error) {
    return res.status(400).json({ mensaje: 'ID de producto no válido', error: error.message });
  }
};

// UPDATE: PUT actualizara nuestro productos
const actualizarProducto = async (req, res) => {
  try {
    const productoActualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!productoActualizado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }

    return res.status(200).json({
      mensaje: 'Producto actualizado correctamente',
      producto: productoActualizado,
    });
  } catch (error) {
    return res.status(400).json({ mensaje: 'Error al actualizar producto', error: error.message });
  }
};

// DELETE: DELETE eliminamos los productos
const eliminarProducto = async (req, res) => {
  try {
    const productoEliminado = await Producto.findByIdAndDelete(req.params.id);
    if (!productoEliminado) {
      return res.status(404).json({ mensaje: 'Producto no encontrado' });
    }

    return res.status(200).json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    return res.status(400).json({ mensaje: 'Error al eliminar producto', error: error.message });
  }
};

module.exports = {
  crearProducto,
  obtenerProductos,
  obtenerProductoPorId,
  actualizarProducto,
  eliminarProducto,
};