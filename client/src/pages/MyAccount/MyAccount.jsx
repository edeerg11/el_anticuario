import useAuth from "../../hooks/useAuth.js";

export default function MyAccount() {
    const { user } = useAuth();

    return (
        <main>
            <h1>Mi cuenta</h1>
            <p>Bienvenido, {user.name}</p>
        </main>
    );
}