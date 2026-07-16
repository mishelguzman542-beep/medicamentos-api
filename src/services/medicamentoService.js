const medicamentoRepository = require('../repositories/medicamentoRepository');

class MedicamentoService {

    async obtenerTodos() {
        return await medicamentoRepository.obtenerTodos();
    }

    async obtenerPorId(id) {
        return await medicamentoRepository.obtenerPorId(id);
    }

    async crear(datos) {
        return await medicamentoRepository.crear(datos);
    }

    async actualizar(id, datos) {
        const medicamento = await medicamentoRepository.obtenerPorId(id);

        if (!medicamento) {
            throw new Error('Medicamento no encontrado');
        }

        return await medicamentoRepository.actualizar(id, datos);
    }

    async eliminar(id) {
        const medicamento = await medicamentoRepository.obtenerPorId(id);

        if (!medicamento) {
            throw new Error('Medicamento no encontrado');
        }

        return await medicamentoRepository.eliminar(id);
    }
}

module.exports = new MedicamentoService();