import { API_URL } from '../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

export class ApiClient {
    private static async getHeaders() {
        const token = await AsyncStorage.getItem('jwt_token');
        return {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        };
    }

    static async get(endpoint: string) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'GET',
            headers: await this.getHeaders(),
        });
        return this.processResponse(response);
    }

    static async post(endpoint: string, body: any) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: await this.getHeaders(),
            body: JSON.stringify(body),
        });
        return this.processResponse(response);
    }

    static async put(endpoint: string, body: any) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'PUT',
            headers: await this.getHeaders(),
            body: JSON.stringify(body),
        });
        return this.processResponse(response);
    }

    static async delete(endpoint: string) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'DELETE',
            headers: await this.getHeaders(),
        });
        return this.processResponse(response);
    }

    private static async processResponse(response: Response) {
        if (response.ok) {
            const text = await response.text();
            try {
                return text ? JSON.parse(text) : null;
            } catch {
                return text;
            }
        } else {
            let errorMessage = 'Something went wrong';
            try {
                const text = await response.text();
                // DEBUG LOGGING
                console.log(`[API Error] ${response.status} ${response.url}`);
                console.log(`[API Response Body]:`, text);

                try {
                    const body = JSON.parse(text);
                    if (body.message) errorMessage = body.message;

                    // Handle validation errors or exception details in 'data'
                    if (body.data) {
                        if (typeof body.data === 'string') {
                            errorMessage += ': ' + body.data;
                        } else if (typeof body.data === 'object') {
                            const errorDetails = Object.values(body.data).join(', ');
                            if (errorDetails) errorMessage += ': ' + errorDetails;
                        }
                    }

                    // Fallback for standard Spring Boot errors if not using custom format
                    if (body.errors && !body.data) {
                        const errorList = Object.values(body.errors).join(', ');
                        if (errorList) errorMessage += ': ' + errorList;
                    }
                } catch {
                    // Response is not JSON, use text directly
                    if (text && text.trim().length > 0) errorMessage = text;
                    else errorMessage = `Error ${response.status}: ${response.statusText}`;
                }
            } catch {
                errorMessage = `Error ${response.status}: ${response.statusText}`;
            }
            throw new Error(errorMessage);
        }
    }
}
