import { api } from "@/services/apiClient";
import { clearAccessToken, setAccessToken } from "@/lib/auth";

export type LoginRequest = {
    username: string;
    password: string;
};

export type LoginResponse = {
    access_token: string;
    token_type: string;
};

export async function login(request: LoginRequest) {
    const res = await api.post<LoginResponse>("/login", request);
    if (res.data?.access_token) setAccessToken(res.data.access_token);
    return res.data;
}

export function logout() {
    clearAccessToken();
}

export function getAuthHeader() {
    if (typeof window === "undefined") return undefined;

    const token = localStorage.getItem("geoface_access_token");
    if (!token) return undefined;

    return { Authorization: `Bearer ${token}` };
}


