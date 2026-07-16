const usuarioRepository = require('../repositories/usuarioRepository');

class UsuarioService {

    async login(usuario, password) {

        const usuarioEncontrado = await usuarioRepository.buscarPorUsuario(usuario);

        if (!usuarioEncontrado) {
            throw new Error('Usuario no encontrado');
        }

        if (usuarioEncontrado.password !== password) {
            throw new Error('Contraseña incorrecta');
        }

        return usuarioEncontrado;

    }

}

module.exports = new UsuarioService();