/**
 * ApiClient
 *
 * Why this class exists:
 * ----------------------------------------------------
 * Playwright already provides the request fixture,
 * but directly using request.get(), request.post(),
 * request.put() in every test creates duplication.
 *
 * This wrapper centralizes:
 * - HTTP operations
 * - Authorization headers
 * - Logging
 * - Request/response handling
 * - Future retry logic
 *
 * Architecture:
 *
 * Tests
 *   ↓
 * Services
 *   ↓
 * ApiClient
 *   ↓
 * Playwright request fixture
 *   ↓
 * Actual API
 *
 * Design Choice:
 * ----------------------------------------------------
 * Using constructor injection instead of static methods.
 *
 * Benefits:
 * - Better testability
 * - Easier dependency injection
 * - Supports multiple authentication contexts
 * - Aligns with enterprise framework design
 */

import {
    APIRequestContext,
    APIResponse
} from '@playwright/test';

/**
 * Centralized HTTP client for API automation.
 *
 * Why use this class?
 * - Avoid repeating request.get(), request.post() in tests.
 * - Centralize headers, authentication and logging.
 * - Keep tests and services clean.
 * - Easy to extend with retry and reporting features.
 *
 * Flow:
 * Test -> Service -> ApiClient -> API
 *
 * Note:
 * Authentication is intentionally handled outside
 * this client (AuthService / TokenManager) to keep
 * responsibilities separated.
 */
export class ApiClient {

    constructor(
        private readonly request: APIRequestContext
    ) {}

    /**
     * Execute HTTP GET request.
     *
     * @param endpoint API endpoint
     * @param headers Optional request headers
     * @returns Playwright APIResponse
     */
    async get(
        endpoint: string,
        headers: Record<string, string> = {}
    ): Promise<APIResponse> {

        return this.request.get(endpoint, {
            headers
        });

    }

    /**
     * Execute HTTP POST request.
     *
     * @param endpoint API endpoint
     * @param payload Request body
     * @param headers Optional request headers
     * @returns Playwright APIResponse
     */
    async post(
        endpoint: string,
        payload: unknown,
        headers: Record<string, string> = {}
    ): Promise<APIResponse> {

        return this.request.post(endpoint, {
            data: payload,
            headers
        });

    }
}