const express = require('express');
const router = express.Router();
const mascotasCtrl = require('../controllers/mascotasController');

router.get('/', mascotasCtrl.getMascotas);
router.post('/', mascotasCtrl.createMascota);
router.put('/:id', mascotasCtrl.updateMascota);
router.delete('/:id', mascotasCtrl.deleteMascota);

module.exports = router;