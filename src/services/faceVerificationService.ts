import { api } from "@/services/apiClient";
import { getAuthHeader } from "@/services/authService";

export type VerifyFaceResponseSuccess = {
    success: true;
    message: string;
    matched_employee_id: string;
    matched_employee_name: string;
    distance: number;
    threshold: number;
};

export type VerifyFaceResponseFailure = {
    success: false;
    message: string;
};

export type VerifyFaceResponse =
    | VerifyFaceResponseSuccess
    | VerifyFaceResponseFailure;

export async function verifyLiveFace(liveImage: File): Promise<VerifyFaceResponse> {
    const authHeader = getAuthHeader();
    const formData = new FormData();
    formData.append("live_image", liveImage);

    const res = await api.post<VerifyFaceResponse>("/verify-face", formData, {
        headers: {
            ...authHeader,
            // Let Axios/Browser set correct multipart boundary.
            "Content-Type": "multipart/form-data",
        },
    });

    return res.data;
}

