const { db } = require('../config/firebase');
const bcrypt = require('bcryptjs');

const registrarUsuario = async (req, res) => {
  try {
    const { nombre, correo, password, rol } = req.body;

    if (!nombre || !correo || !password || !rol) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Guardar en Firestore usando Admin SDK
    const docRef = await db.collection('usuarios').add({
      nombre,
      correo,
      password: hashedPassword,
      rol
    });

    res.status(201).json({ message: 'Usuario creado', id: docRef.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear usuario' });
  }
};

const obtenerUsuarios = async (req, res) => {
  try {
    const snapshot = await db.collection('usuarios').get();
    const usuarios = [];
    snapshot.forEach(doc => {
      usuarios.push({ id: doc.id, ...doc.data() });
    });
    res.json(usuarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener usuarios' });
  }
};

module.exports = { registrarUsuario, obtenerUsuarios };