import { config } from '../utils/config.js';

/**
 * AuthPayload
 *
 * Responsible for creating
 * authentication request payloads.
 */
export class AuthPayload {

    /**
     * Builds login request payload.
     *
     * Returns:
     * {
     *    username,
     *    password
     * }
     */
    static loginPayload() {

        return {
            username: config.username,
            password: config.password
        };

    }

}