const { Router } = require('express');
const { registrarUsuario, obtenerUsuarios } = require('../controllers/usuarios.controller');

const router = Router();

// Registrar un nuevo usuario
router.post('/registrar', registrarUsuario);

// Listar todos los usuarios
router.get('/', obtenerUsuarios);

module.exports = router;