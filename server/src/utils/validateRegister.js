export function validateRegister(body) {
    const { name, email, password } = body ?? {};

    if (typeof name !== "string" || !name.trim() ||
        name.trim().length > 100) {
        return "El nombre no es válido";
    }

    if (typeof email !== "string" ||
        email.trim().length > 255 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "El correo electrónico no es válido";
    }

    if (typeof password !== "string" ||
        Array.from(password).length < 15) {
        return "La contraseña debe tener al menos 15 caracteres";
    }

    if (Buffer.byteLength(password, "utf8") > 72) {
        return "La contraseña supera la longitud máxima permitida";
    }

    return null;
}