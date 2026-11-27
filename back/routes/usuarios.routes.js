
import express from "express";
import * as usuariosController from "../controllers/usuarios.controller.js";

const router = express.Router();

router.post("/registro", usuariosController.crearUsuario);
router.post("/login", usuariosController.login);

export default router;
