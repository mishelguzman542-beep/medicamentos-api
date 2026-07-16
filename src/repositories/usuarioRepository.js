const Usuario = require('../models/usuarioModel');

class UsuarioRepository {

    async buscarPorUsuario(usuario) {
        return await Usuario.findOne({
            where: { usuario }
        });
    }

}

module.exports = new UsuarioRepository();