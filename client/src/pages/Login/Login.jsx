import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import useAuth from "../../hooks/useAuth.js";
import "../../styles/AuthForm.css";

export default function Login() {
    const { login, isAuthenticated } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const location = useLocation();

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setIsSubmitting(true);

        try {
            await login({ email, password });
        } catch (error) {
            setError(error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    if (isAuthenticated) {
        return (
            <Navigate
                to={location.state?.from || "/"}
                replace
            />
        );
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <h1>Iniciar sesión</h1>

                {location.state?.registrationSuccess && (
                    <p className="auth-success" role="status">
                        Cuenta creada correctamente. Ya puedes iniciar sesión.
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">
                        Correo electrónico
                    </label>

                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <label htmlFor="password">
                        Contraseña
                    </label>

                    <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />

                    <label className="password-visibility">
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={(event) => {
                                setShowPassword(event.target.checked);
                            }}
                        />
                        Mostrar contraseña
                    </label>

                    {error && (
                        <p className="auth-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting
                            ? "Iniciando sesión..."
                            : "Iniciar sesión"}
                    </button>

                    <Link to="/register">Crear una cuenta</Link>
                </form>

                <Link to="/">Volver al inicio</Link>
            </section>
        </main>
    );
}