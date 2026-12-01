import { ApiClient } from '../clients/apiclient.js';
import { TokenManager } from '../utils/tokenmanager.js';
import { UserPayload } from '../payloads/userpayload.js';
import { CreateUserRequest } from '../models/createuserrequest.js';

/**
 * UserService
 *
 * Handles user-related APIs.
 *
 * Responsibility:
 * - Get authenticated user details
 * - Get user profile
 * - Future user operations
 */
export class UserService {

    constructor(
        private readonly apiClient: ApiClient,
        private readonly tokenManager: TokenManager
    ) {}

    /**
     * Get currently authenticated user.
     *
     * Endpoint:
     * GET /auth/me
     */
    async getCurrentUser() {

        const token =
            await this.tokenManager.getToken();

        return this.apiClient.get(
            '/auth/me',
            {
                Authorization: `Bearer ${token}`
            }
        );

    }


        /**
     * Create User
     *
     * Endpoint:
     * POST /users/add
     *
     * Creates a new user using
     * request payload generated
     * by UserPayload builder.
     *
     * @param payload Create User Request
     *
     * @returns API Response
     */
    async createUser(
        payload: CreateUserRequest
    ) {

        return this.apiClient.post(
            '/users/add',
            payload
        );

    }

}