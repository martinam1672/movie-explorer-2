
import * as comentariosRepository from "../repositories/comentarios.repository.js";
import * as listasRepository from "../repositories/listas.repository.js";

const crearComentario = async (datos) => {
    const lista = await listasRepository.buscarPorId(datos.lista);

    if (!lista) {
        const error = new Error("Lista no encontrada");
        error.status = 404;
        throw error;
    }

    if (!lista.publica) {
        const error = new Error("No se puede comentar en una lista privada");
        error.status = 403;
        throw error;
    }

    return await comentariosRepository.crear(datos);
};

const obtenerComentarios = async (listaId) => {
    return await comentariosRepository.buscarPorLista(listaId);
};

const eliminarComentario = async (id, usuarioId) => {
    const comentario = await comentariosRepository.buscarPorId(id);

    if (!comentario) {
        const error = new Error("Comentario no encontrado");
        error.status = 404;
        throw error;
    }

    const lista = await listasRepository.buscarPorId(comentario.lista);

    if (!lista) {
        const error = new Error("Lista no encontrada");
        error.status = 404;
        throw error;
    }

    const esAutor = comentario.usuario.toString() === usuarioId.toString();
    const esDueño = lista.usuario.toString() === usuarioId.toString();

    if (!esAutor && !esDueño) {
        const error = new Error("No tenés permiso para eliminar este comentario");
        error.status = 403;
        throw error;
    }

    return await comentariosRepository.eliminar(id);
};

export {
    crearComentario,
    obtenerComentarios,
    eliminarComentario
};
