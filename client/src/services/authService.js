import { apiRequest } from "./apiService.js";

function sendAuthData(endpoint, data) {
    return apiRequest(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });
}

export function registerUser(data) {
    return sendAuthData("/auth/register", data);
}

export function loginUser(credentials) {
    return sendAuthData("/auth/login", credentials);
}

export function getCurrentUser(token) {
    return apiRequest("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}