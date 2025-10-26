const { db } = require('../config/firebase');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTRO
const registerUser = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;
    if (!nombre || !email || !password || !rol)
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });

    const userQuery = await db.collection('usuarios').where('email', '==', email).get();
    if (!userQuery.empty) return res.status(400).json({ message: 'Correo ya registrado' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const savedUser = await db.collection('usuarios').add({
      nombre,
      email,
      password: hashedPassword,
      rol
    });

    res.json({ message: 'Usuario registrado', id: savedUser.id });
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar usuario', error });
  }
};

// LOGIN
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Correo y contraseña obligatorios' });

    const userQuery = await db.collection('usuarios').where('email', '==', email).get();
    if (userQuery.empty) return res.status(400).json({ message: 'Usuario no encontrado' });

    const userData = userQuery.docs[0].data();
    const userId = userQuery.docs[0].id;

    const passwordMatch = await bcrypt.compare(password, userData.password);
    if (!passwordMatch) return res.status(400).json({ message: 'Contraseña incorrecta' });

    const token = jwt.sign(
      { uid: userId, rol: userData.rol, email: userData.email },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({
      token,
      rol: userData.rol,
      nombre: userData.nombre
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en el login', error });
  }
};

module.exports = { registerUser, loginUser };