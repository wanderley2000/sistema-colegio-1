const { Router } = require('express');
const { db } = require('../config/firebase');
const multer = require('multer');

const router = Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', upload.single('imagen'), async (req, res) => {
  try {
    const estudianteData = req.body;

    if (req.file) {
      estudianteData.imagen = req.file.originalname;
    }

    await db.collection('estudiantes').add(estudianteData);
    res.status(201).json({ message: 'Estudiante creado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al guardar estudiante' });
  }
});

router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('estudiantes').get();
    const estudiantes = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json(estudiantes);
  } catch (error) {
    console.error('Error al obtener estudiantes:', error);
    res.status(500).json({ message: 'Error al obtener estudiantes' });
  }
});

module.exports = router;