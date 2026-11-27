
import * as usuariosRepository from "../repositories/usuarios.repository.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const crearUsuario = async (datos) => {
    if (!datos.nombre || !datos.email || !datos.password) {
        const error = new Error("Completá todos los campos");
        error.status = 400;
        throw error;
    }

    const usuarioExistente = await usuariosRepository.buscarPorEmail(datos.email);

    if (usuarioExistente) {
        const error = new Error("El email ya está registrado");
        error.status = 400;
        throw error;
    }

    const passwordEncriptada = await bcrypt.hash(datos.password, 10);

    const nuevoUsuario = await usuariosRepository.crear({
        nombre: datos.nombre,
        email: datos.email,
        password: passwordEncriptada
    });

    return {
        id: nuevoUsuario._id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email
    };
};

const login = async (email, password) => {
    if (!email || !password) {
        const error = new Error("Completá email y contraseña");
        error.status = 400;
        throw error;
    }

    const usuario = await usuariosRepository.buscarPorEmail(email);

    if (!usuario) {
        const error = new Error("Email o contraseña incorrectos");
        error.status = 401;
        throw error;
    }

    const passwordValida = await bcrypt.compare(
        password,
        usuario.password
    );

    if (!passwordValida) {
        const error = new Error("Email o contraseña incorrectos");
        error.status = 401;
        throw error;
    }

    const token = jwt.sign(
        { id: usuario._id.toString() },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

    return {
        mensaje: "Login correcto",
        token,
        usuario: {
            id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email
        }
    };
};

export {
    crearUsuario,
    login
};
