
import * as listasService from "../services/listas.service.js";

const crearLista = async (req, res) => {
    try {
        const lista = await listasService.crearLista({
            ...req.body,
            usuario: req.usuario.id
        });

        res.status(201).json(lista);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const obtenerMisListas = async (req, res) => {
    try {
        const listas = await listasService.obtenerListasUsuario(req.usuario.id);
        res.status(200).json(listas);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const obtenerListasPublicas = async (req, res) => {
    try {
        const listas = await listasService.obtenerListasPublicas();
        res.status(200).json(listas);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const obtenerLista = async (req, res) => {
    try {
        const lista = await listasService.obtenerListaPorId(
            req.params.id,
            req.usuario.id
        );

        res.status(200).json(lista);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const actualizarLista = async (req, res) => {
    try {
        const lista = await listasService.actualizarLista(
            req.params.id,
            req.usuario.id,
            req.body
        );

        res.status(200).json(lista);
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

const eliminarLista = async (req, res) => {
    try {
        await listasService.eliminarLista(req.params.id, req.usuario.id);

        res.status(200).json({
            mensaje: "Lista eliminada correctamente"
        });
    } catch (error) {
        res.status(error.status || 500).json({ mensaje: error.message });
    }
};

export {
    crearLista,
    obtenerMisListas,
    obtenerListasPublicas,
    obtenerLista,
    actualizarLista,
    eliminarLista
};
