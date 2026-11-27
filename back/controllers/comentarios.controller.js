
import * as comentariosService from "../services/comentarios.service.js";

const crearComentario = async (req, res) => {
    try {
        const comentario = await comentariosService.crearComentario({
            ...req.body,
            usuario: req.usuario.id
        });

        res.status(201).json(comentario);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const obtenerComentarios = async (req, res) => {
    try {
        const comentarios = await comentariosService.obtenerComentarios(
            req.params.listaId
        );

        res.status(200).json(comentarios);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const eliminarComentario = async (req, res) => {
    try {
        await comentariosService.eliminarComentario(
            req.params.id,
            req.usuario.id
        );

        res.status(200).json({ mensaje: "Comentario eliminado correctamente" });
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

export {
    crearComentario,
    obtenerComentarios,
    eliminarComentario
};
