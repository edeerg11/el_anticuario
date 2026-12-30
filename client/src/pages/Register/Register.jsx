import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import useAuth from "../../hooks/useAuth.js";
import "../../styles/AuthForm.css";

export default function Register() {
    const { register, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (form.password !== form.confirmPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        setIsSubmitting(true);

        try {
            await register({
                name: form.name,
                email: form.email,
                password: form.password
            });

            navigate("/login", {
                replace: true,
                state: { registrationSuccess: true }
            });

        } catch (error) {
            setError(error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return (
        <main className="auth-page">
            <section className="auth-card">
                <h1>Crear cuenta</h1>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">Nombre</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        maxLength={100}
                        required
                    />

                    <label htmlFor="email">
                        Correo electrónico
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        maxLength={255}
                        required
                    />

                    <label htmlFor="password">
                        Contraseña
                    </label>
                    <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.password}
                        onChange={handleChange}
                        minLength={10}
                        required
                    />

                    <small>Mínimo 10 caracteres.</small>

                    <label htmlFor="confirmPassword">
                        Confirmar contraseña
                    </label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.confirmPassword}
                        onChange={handleChange}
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

                    <button
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? "Creando cuenta..."
                            : "Crear cuenta"}
                    </button>
                </form>

                <Link to="/login">
                    Ya tengo una cuenta
                </Link>
            </section>
        </main>
    );
}