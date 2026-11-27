
import express from "express";
import * as listasController from "../controllers/listas.controller.js";
import { verificarToken } from "../middlewares/auth.js";

const router = express.Router();

// Rutas públicas
router.get("/publicas", listasController.obtenerListasPublicas);

// Rutas que requieren autenticación
router.post("/", verificarToken, listasController.crearLista);
router.get("/mis-listas", verificarToken, listasController.obtenerMisListas);
router.get("/:id", verificarToken, listasController.obtenerLista);
router.put("/:id", verificarToken, listasController.actualizarLista);
router.delete("/:id", verificarToken, listasController.eliminarLista);

export default router;
