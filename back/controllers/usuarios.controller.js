
import * as usuariosService from "../services/usuarios.service.js";

const crearUsuario = async (req, res) => {
    try {
        const usuario = await usuariosService.crearUsuario(req.body);

        res.status(201).json(usuario);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const login = async (req, res) => {
    try {
        const resultado = await usuariosService.login(
            req.body.email,
            req.body.password
        );

        res.status(200).json(resultado);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

export {
    crearUsuario,
    login
};
