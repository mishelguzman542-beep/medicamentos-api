const Medicamento = require('../models/medicamentoModel');

class MedicamentoRepository {

    async obtenerTodos() {
        return await Medicamento.findAll();
    }

    async obtenerPorId(id) {
        return await Medicamento.findByPk(id);
    }

    async crear(datos) {
        return await Medicamento.create(datos);
    }

    async actualizar(id, datos) {
        const medicamento = await Medicamento.findByPk(id);

        if (!medicamento) {
            return null;
        }

        return await medicamento.update(datos);
    }

    async eliminar(id) {
        const medicamento = await Medicamento.findByPk(id);

        if (!medicamento) {
            return null;
        }

        await medicamento.destroy();

        return medicamento;
    }

}

module.exports = new MedicamentoRepository();