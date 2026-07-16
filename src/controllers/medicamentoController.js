const medicamentoService = require('../services/medicamentoService');

class MedicamentoController {

    async obtenerTodos(req, res) {
        try {
            const medicamentos = await medicamentoService.obtenerTodos();

            res.status(200).json({
                success: true,
                data: medicamentos
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async obtenerPorId(req, res) {
        try {
            const { id } = req.params;

            const medicamento = await medicamentoService.obtenerPorId(id);

            if (!medicamento) {
                return res.status(404).json({
                    success: false,
                    message: 'Medicamento no encontrado'
                });
            }

            res.status(200).json({
                success: true,
                data: medicamento
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async crear(req, res) {
        try {
            const medicamento = await medicamentoService.crear(req.body);

            res.status(201).json({
                success: true,
                message: 'Medicamento registrado correctamente',
                data: medicamento
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async actualizar(req, res) {
        try {
            const { id } = req.params;

            const medicamento = await medicamentoService.actualizar(id, req.body);

            res.status(200).json({
                success: true,
                message: 'Medicamento actualizado correctamente',
                data: medicamento
            });

        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }

    async eliminar(req, res) {
        try {
            const { id } = req.params;

            await medicamentoService.eliminar(id);

            res.status(200).json({
                success: true,
                message: 'Medicamento eliminado correctamente'
            });

        } catch (error) {
            res.status(404).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new MedicamentoController();