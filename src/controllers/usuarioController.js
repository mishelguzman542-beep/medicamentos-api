const usuarioService = require('../services/usuarioService');

class UsuarioController {

    async login(req, res) {

        try {

            const { usuario, password } = req.body;

            const usuarioEncontrado = await usuarioService.login(usuario, password);

            res.status(200).json({

                success: true,
                message: 'Inicio de sesión exitoso',

                usuario: {

                    id: usuarioEncontrado.id,
                    nombre: usuarioEncontrado.nombre,
                    usuario: usuarioEncontrado.usuario,
                    email: usuarioEncontrado.email

                }

            });

        } catch (error) {

            res.status(401).json({

                success: false,
                message: error.message

            });

        }

    }

}

module.exports = new UsuarioController();