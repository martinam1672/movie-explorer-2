
import mongoose from "mongoose";

const comentarioSchema = new mongoose.Schema({
    texto: {
        type: String,
        required: true
    },
    lista: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Lista",
        required: true
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    fechaDeCreacion: {
        type: Date,
        default: Date.now
    }
});

export const Comentario = mongoose.model("Comentario", comentarioSchema);
