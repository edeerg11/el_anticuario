import { createBrowserRouter } from "react-router";
import App from "./App.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import MyAccount from "./pages/MyAccount/MyAccount.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/mi-cuenta",
        element: (
            <ProtectedRoute>
                <MyAccount />
            </ProtectedRoute>
        )
    }
]);

export default router;