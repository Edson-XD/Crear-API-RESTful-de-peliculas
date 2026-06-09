const validarApiKey = (req, res, next) => {
    // Para probar, enviaremos la key en los headers como 'x-api-key'
    const apiKey = req.header('x-api-key');
    const API_KEY_SECRETA = "mi_clave_secreta_123";

    if (!apiKey || apiKey !== API_KEY_SECRETA) {
        return res.status(401).json({ mensaje: 'No autorizado. API Key inválida o faltante.' });
    }
    next();
};

module.exports = validarApiKey;