
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { conectarBase } from "./config/db.js";

import usuariosRoutes from "./routes/usuarios.routes.js";
import listasRoutes from "./routes/listas.routes.js";
import comentariosRoutes from "./routes/comentarios.routes.js";

dotenv.config();

await conectarBase();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/listas", listasRoutes);
app.use("/api/comentarios", comentariosRoutes);

app.get("/", (req, res) => {
    res.json({ mensaje: "API MovieExplorer funcionando" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
