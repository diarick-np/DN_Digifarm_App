import api from '../apis/axios';

// Interface tetap sama, sudah bagus!
interface LoginResponse {
    data: string;
}

interface LoginRequest {
    email: string;
    password: string;
}

export const loginUser = async (email:string, password:string): Promise<LoginResponse> => {
    try {
        const request: LoginRequest ={
            email,
            password
        }
        const response = await api.post<LoginResponse>('/Auth/login', request);
        return response.data;
    } catch (error: any) {
        const errorMessage = error.response?.data?.message || "Terjadi kesalahan saat login";
        console.error(errorMessage);
        throw new Error(errorMessage);
    }
};