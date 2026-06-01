import { api } from "@/services/apiClient";
import { getAuthHeader } from "@/services/authService";

export type Employee = {
    id: string;
    name: string;
    registered_image_path?: string;
};

export async function fetchEmployees() {
    const authHeader = getAuthHeader();
    const res = await api.get<Employee[]>("/employees", {
        headers: authHeader,
    });
    return res.data;
}

