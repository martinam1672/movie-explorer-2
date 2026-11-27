
import { Usuario } from "../models/usuario.js";

const crear = async (datos) => {
    return await Usuario.create(datos);
};

const buscarPorEmail = async (email) => {
    return await Usuario.findOne({ email });
};

const buscarPorId = async (id) => {
    return await Usuario.findById(id);
};

export {
    crear,
    buscarPorEmail,
    buscarPorId
};
