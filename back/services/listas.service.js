
import * as listasRepository from "../repositories/listas.repository.js";

const crearLista = async (datos) => {
    if (!datos.nombre || !datos.nombre.trim()) {
        const error = new Error("El nombre de la lista es obligatorio");
        error.status = 400;
        throw error;
    }

    return await listasRepository.crear(datos);
};

const obtenerListasUsuario = async (usuarioId) => {
    return await listasRepository.buscarPorUsuario(usuarioId);
};

const obtenerListasPublicas = async () => {
    return await listasRepository.buscarPublicas();
};

const obtenerListaPorId = async (id, usuarioId) => {
    const lista = await listasRepository.buscarPorId(id);

    if (!lista) {
        const error = new Error("Lista no encontrada");
        error.status = 404;
        throw error;
    }

    if (!lista.publica && lista.usuario.toString() !== usuarioId.toString()) {
        const error = new Error("No tenés permiso para ver esta lista");
        error.status = 403;
        throw error;
    }

    return lista;
};

const actualizarLista = async (id, usuarioId, datos) => {
    const lista = await listasRepository.buscarPorId(id);

    if (!lista) {
        const error = new Error("Lista no encontrada");
        error.status = 404;
        throw error;
    }

    if (lista.usuario.toString() !== usuarioId.toString()) {
        const error = new Error("No tenés permiso para editar esta lista");
        error.status = 403;
        throw error;
    }

    return await listasRepository.actualizar(id, {
        nombre: datos.nombre,
        publica: datos.publica,
        peliculas: datos.peliculas
    });
};

const eliminarLista = async (id, usuarioId) => {
    const lista = await listasRepository.buscarPorId(id);

    if (!lista) {
        const error = new Error("Lista no encontrada");
        error.status = 404;
        throw error;
    }

    if (lista.usuario.toString() !== usuarioId.toString()) {
        const error = new Error("No tenés permiso para eliminar esta lista");
        error.status = 403;
        throw error;
    }

    return await listasRepository.eliminar(id);
};

export {
    crearLista,
    obtenerListasUsuario,
    obtenerListasPublicas,
    obtenerListaPorId,
    actualizarLista,
    eliminarLista
};
