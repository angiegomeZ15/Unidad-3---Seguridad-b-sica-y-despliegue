let usuarios = [];

// GET → listar usuarios
const obtenerUsuarios = (req, res) => {
  res.json(usuarios);
};

// GET por ID
const obtenerUsuarioPorId = (req, res) => {
  const id = req.params.id;
  const usuario = usuarios[id];

  if (!usuario) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  res.json(usuario);
};

// POST → crear usuario con validaciones (Reto 2)
const crearUsuario = (req, res) => {
  const { nombre, edad } = req.body;

  // 1. Validar que los campos no estén vacíos
  if (!nombre || nombre.trim() === "" || edad === undefined) {
    return res.status(400).json({ 
      estado: "error", 
      mensaje: "El nombre y la edad son obligatorios." 
    });
  }

  // 2. Validar tipos de datos (Edad debe ser un número)
  if (typeof edad !== 'number') {
    return res.status(400).json({ 
      estado: "error", 
      mensaje: "La edad debe ser un número." 
    });
  }

  const nuevoUsuario = { nombre, edad };
  usuarios.push(nuevoUsuario);

  res.status(201).json({
    mensaje: "Usuario creado con éxito",
    usuario: nuevoUsuario
  });
};

// PUT → actualizar usuario
const actualizarUsuario = (req, res) => {
  const id = req.params.id;

  if (!usuarios[id]) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  usuarios[id] = req.body;
  res.json({ mensaje: 'Usuario actualizado', usuario: usuarios[id] });
};

// DELETE → eliminar usuario
const eliminarUsuario = (req, res) => {
  const id = req.params.id;

  if (!usuarios[id]) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  usuarios.splice(id, 1);
  res.json({ mensaje: 'Usuario eliminado' });
};

// Exportación de todas las funciones
module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};