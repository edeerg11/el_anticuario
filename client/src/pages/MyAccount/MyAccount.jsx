import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth.js";
import { getCurrentUser } from "../../services/authService.js";
import { Link } from "react-router";
import "./MyAccount.css";

export default function MyAccount() {
    const { token, logout } = useAuth();

    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadProfile() {
            try {
                const data = await getCurrentUser(token);

                if (active) {
                    setProfile(data.user);
                }
            } catch (error) {
                if (!active) return;

                if (error.status === 401) {
                    logout();
                    return;
                }

                setError(error.message);
            }
        }

        loadProfile();

        return () => {
            active = false;
        };
    }, [token, logout]);

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (!profile) {
        return <p role="status">Cargando perfil...</p>;
    }

    return (
        <main className="account-page">
            <section className="account-card">
                <h1>Mi cuenta</h1>

                <div className="account-profile">
                    {profile.avatar ? (
                        <img
                            className="account-avatar"
                            src={profile.avatar}
                            alt="Foto de perfil"
                        />
                    ) : (
                        <span className="account-avatar">
                            {profile.name.charAt(0).toUpperCase()}
                        </span>
                    )}

                    <div>
                        <h2>{profile.name}</h2>
                        <p>
                            {profile.role === "admin"
                                ? "Administrador"
                                : "Cliente"}
                        </p>
                    </div>
                </div>

                <dl className="account-details">
                    <dt>Correo electrónico</dt>
                    <dd>{profile.email}</dd>
                </dl>

                <div className="account-actions">
                    <Link to="/">Volver al inicio</Link>

                    <button
                        type="button"
                        className="account-logout"
                        onClick={logout}
                    >
                        Cerrar sesión
                    </button>
                </div>
            </section>
        </main>
    );
}