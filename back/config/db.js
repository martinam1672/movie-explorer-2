
import mongoose from "mongoose";

export async function conectarBase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Conectado a MongoDB");
    } catch (error) {
        console.log("Error al conectar con MongoDB:");
        console.log(error.message);
        process.exit(1);
    }
}
