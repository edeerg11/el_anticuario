import { useState } from "react";
import { AuthContext } from "./AuthContext.js";
import {
    registerUser,
    loginUser
} from "../services/authService.js";

export default function AuthProvider({ children }) {
    const [session, setSession] = useState(null);

    async function login(credentials) {
        const data = await loginUser(credentials);

        setSession({
            token: data.token,
            user: data.user
        });

        return data.user;
    }

    async function register(data) {
        return registerUser(data);
    }

    function logout() {
        setSession(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user: session?.user ?? null,
                token: session?.token ?? null,
                isAuthenticated: Boolean(session),
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}