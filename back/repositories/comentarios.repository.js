
import { Comentario } from "../models/comentario.js";

const crear = async (datos) => {
    return await Comentario.create(datos);
};

const buscarPorLista = async (listaId) => {
    return await Comentario.find({ lista: listaId })
        .populate("usuario", "nombre");
};
const buscarPorId = async (id) => {
    return await Comentario.findById(id);
};

const eliminar = async (id) => {
    return await Comentario.findByIdAndDelete(id);
};

export {
    crear,
    buscarPorLista,
    buscarPorId,
    eliminar
};
