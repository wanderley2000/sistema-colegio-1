const { Router } = require('express');
const { db } = require('../config/firebase');
const multer = require('multer');

const router = Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post('/', upload.single('imagen'), async (req, res) => {
  try {
    const docenteData = req.body;

    if (req.file) {
      docenteData.imagen = req.file.originalname;
    }
    await db.collection('docentes').add(docenteData);
    res.status(201).json({ message: 'Docente creado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al guardar docente' });
  }

});

router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('docentes').get();
    const docentes = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.status(200).json(docentes);
  } catch (error) {
    console.error('Error al obtener docentes:', error);
    res.status(500).json({ message: 'Error al obtener docentes' });
  }
});

module.exports = router;