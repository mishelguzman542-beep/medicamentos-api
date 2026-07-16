const express = require('express');
const router = express.Router();

const medicamentoController = require('../controllers/medicamentoController');
const validarMedicamento = require('../validations/medicamentoValidation');

router.get('/', medicamentoController.obtenerTodos);

router.get('/:id', medicamentoController.obtenerPorId);

router.post(
    '/',
    validarMedicamento,
    medicamentoController.crear
);

router.put(
    '/:id',
    validarMedicamento,
    medicamentoController.actualizar
);

router.delete('/:id', medicamentoController.eliminar);

module.exports = router;