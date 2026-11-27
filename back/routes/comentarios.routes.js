
import express from "express";
import * as comentariosController from "../controllers/comentarios.controller.js";
import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

router.get("/:listaId", comentariosController.obtenerComentarios);
router.post("/", verificarToken, comentariosController.crearComentario);
router.delete("/:id", verificarToken, comentariosController.eliminarComentario);

export default router;
