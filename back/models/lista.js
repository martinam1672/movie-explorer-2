
import mongoose from "mongoose";

const listaSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    publica: {
        type: Boolean,
        default: false
    },
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    peliculas: [{
        tmdbId: Number,
        titulo: String,
        poster: String
    }],
    fechaDeCreacion: {
        type: Date,
        default: Date.now
    }
});

export const Lista = mongoose.model("Lista", listaSchema);
