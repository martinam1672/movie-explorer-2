
import { Lista } from "../models/lista.js";

const crear = async (datos) => {
    return await Lista.create(datos);
};

const buscarPorId = async (id) => {
    return await Lista.findById(id);
};

const buscarPorUsuario = async (usuarioId) => {
    return await Lista.find({ usuario: usuarioId });
};

const buscarPublicas = async () => {
    return await Lista.find({ publica: true })
        .populate("usuario", "nombre");
};

const actualizar = async (id, datos) => {
    return await Lista.findByIdAndUpdate(id, datos, {
        new: true,
        runValidators: true
    });
};

const eliminar = async (id) => {
    return await Lista.findByIdAndDelete(id);
};

export {
    crear,
    buscarPorId,
    buscarPorUsuario,
    buscarPublicas,
    actualizar,
    eliminar
};
