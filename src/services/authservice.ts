import { ApiClient } from '../clients/apiclient.js';
import { AuthPayload } from '../payloads/authpayload.js';

/**
 * AuthService
 *
 * Handles authentication-related APIs.
 *
 * Responsibility:
 * - Generate JWT token
 * - Refresh token (future)
 * - Support multiple auth mechanisms
 *
 * Note:
 * Authentication details are externalized
 * through configuration to avoid hardcoding
 * credentials in source code.
 */
export class AuthService {

    constructor(
        private readonly apiClient: ApiClient
    ) {}

    /**
     * Generate authentication token.
     *
     * DummyJson endpoint:
     * POST /auth/login
     */
    async generateToken(): Promise<string> {

        const response = await this.apiClient.post(
            '/auth/login',
            AuthPayload.loginPayload()
        );

        const responseBody = await response.json();

        if (!response.ok()) {

            throw new Error(
                `Authentication Failed: ${JSON.stringify(responseBody)}`
            );

        }

        return responseBody.accessToken;

    }

}