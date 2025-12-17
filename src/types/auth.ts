export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    firstname: string;
    lastname: string;
    email: string;
    password: string;
    role?: string;
}

export interface AuthResponse {
    token: string;
    userId: number;
    email: string;
    firstname: string;
    lastname: string;
    role: string;
}
