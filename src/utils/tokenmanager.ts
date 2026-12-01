import { AuthService } from '../services/authservice.js';

/**
 * TokenManager
 *
 * Centralized token management.
 *
 * Responsibilities:
 * - Cache token
 * - Reuse token
 * - Refresh token when required
 */
export class TokenManager {

    private token: string | undefined;

    constructor(
        private readonly authService: AuthService
    ) {}

    /**
     * Returns cached token.
     *
     * Generates a new token only if one
     * does not already exist.
     */
    async getToken(): Promise<string> {

        if (!this.token) {

            this.token =
                await this.authService.generateToken();

        }

        return this.token;

    }

    /**
     * Forces token regeneration.
     */
    async refreshToken(): Promise<string> {

        this.token =
            await this.authService.generateToken();

        return this.token;

    }

    /**
     * Clears cached token.
     */
    clearToken(): void {

        this.token = undefined;

    }
}