
import jwt from "jsonwebtoken";

const verificarToken = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization || !authorization.startsWith("Bearer ")) {
            return res.status(401).json({
                mensaje: "No estás autenticado"
            });
        }

        const token = authorization.split(" ")[1];

        const datos = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = { id: datos.id };

        next();
    } catch (error) {
        return res.status(401).json({
            mensaje: "Token inválido o vencido"
        });
    }
};

export { verificarToken };
