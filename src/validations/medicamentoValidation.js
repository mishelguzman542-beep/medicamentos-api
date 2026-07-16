const { body, validationResult } = require('express-validator');

const validarMedicamento = [

    body('nombre')
        .notEmpty()
        .withMessage('El nombre es obligatorio'),

    body('descripcion')
        .notEmpty()
        .withMessage('La descripción es obligatoria'),

    body('precio')
        .isFloat({ gt: 0 })
        .withMessage('El precio debe ser mayor que 0'),

    body('stock')
        .isInt({ min: 0 })
        .withMessage('El stock debe ser un número mayor o igual a 0'),

    body('fechaCaducidad')
        .isDate()
        .withMessage('La fecha de caducidad no es válida'),

    (req, res, next) => {

        const errores = validationResult(req);

        if (!errores.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errores.array()
            });
        }

        next();

    }

];

module.exports = validarMedicamento;