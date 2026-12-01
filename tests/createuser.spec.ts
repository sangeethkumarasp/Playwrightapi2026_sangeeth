import { test, expect } from '@playwright/test';

import { ApiClient } from '../src/clients/apiclient.js';
import { UserService } from '../src/services/userservice.js';
import { AuthService } from '../src/services/authservice.js';
import { TokenManager } from '../src/utils/tokenmanager.js';

import { UserPayload } from '../src/payloads/userpayload.js';

import { CreateUserRequest }
    from '../src/models/createuserrequest.js';

import { CreateUserResponse }
    from '../src/models/createuserresponse.js';

import { SchemaValidator }
    from '../src/utils/schemavalidator.js';

import { createUserSchema }
    from '../src/schemas/createuser.schema.js';

test(
    'Create User With Nested Payload Validation',
    async ({ request }) => {

        /**
         * Create ApiClient instance.
         *
         * ApiClient acts as the centralized
         * HTTP communication layer.
         *
         * Every service uses ApiClient
         * instead of directly using
         * Playwright request fixture.
         */
        const apiClient =
            new ApiClient(request);

        const authService =
            new AuthService(apiClient);

        const tokenManager =
            new TokenManager(authService);

        /**
         * Create UserService instance.
         *
         * UserService contains all
         * user-related API operations.
         */
        const userService =
            new UserService(apiClient, tokenManager);

        /**
         * Generate default request payload.
         *
         * Payload Builder Pattern:
         *
         * Creates a valid request body
         * using default values.
         *
         * Future negative scenarios:
         *
         * UserPayload.createUserPayload({
         *      email: 'invalid-email'
         * });
         *
         * UserPayload.createUserPayload({
         *      firstName: ''
         * });
         */
        const payload: CreateUserRequest =
            UserPayload.createUserPayload();

        /**
         * Execute Create User API.
         *
         * Endpoint:
         * POST /users/add
         */
        const response =
            await userService.createUser(payload);

        /**
         * Validate HTTP Status Code.
         *
         * Create User endpoint should
         * return HTTP 201 Created.
         */
        expect(response.status())
            .toBe(201);

        /**
         * Convert API response
         * from JSON into strongly typed
         * TypeScript object.
         *
         * Benefits:
         * - IntelliSense
         * - Type Safety
         * - Easier Navigation
         */
        const responseBody: CreateUserResponse =
            await response.json();

        /**
         * CONTRACT VALIDATION
         * ---------------------
         *
         * Validate response against
         * AJV schema.
         *
         * This validates:
         *
         * - Required fields exist
         * - Correct datatypes
         * - Nested objects exist
         * - API contract integrity
         *
         * Example:
         *
         * firstName must exist.
         * role must exist.
         * company must be object.
         */
        SchemaValidator.validate(
            createUserSchema,
            responseBody
        );

        /**
         * BUSINESS VALIDATIONS
         * ---------------------
         *
         * These validations verify
         * actual business data.
         *
         * AJV validates structure.
         * Playwright validates values.
         */

        expect(responseBody.firstName)
            .toBe('Sangeeth');

        expect(responseBody.lastName)
            .toBe('Kumar');

        expect(responseBody.email)
            .toBe('sangeeth.kumar@test.com');

        expect(responseBody.role)
            .toBe('user');

        /**
         * NESTED OBJECT VALIDATION
         *
         * Validate Address Information
         */
        expect(responseBody.address.city)
            .toBe('Coimbatore');

        expect(responseBody.address.state)
            .toBe('Tamil Nadu');

        expect(responseBody.address.country)
            .toBe('India');

        /**
         * Validate Hair Information
         */
        expect(responseBody.hair.color)
            .toBe('Black');

        expect(responseBody.hair.type)
            .toBe('Straight');

        /**
         * Validate Company Information
         */
        expect(
            responseBody.company.department
        ).toBe('Engineering');

        expect(
            responseBody.company.name
        ).toBe('ABC Technologies');

        expect(
            responseBody.company.title
        ).toBe('Senior Automation Engineer');

        /**
         * Validate Banking Information
         */
        expect(
            responseBody.bank.currency
        ).toBe('INR');

        expect(
            responseBody.bank.cardType
        ).toBe('Visa');

        /**
         * Validate Crypto Information
         */
        expect(
            responseBody.crypto.coin
        ).toBe('Bitcoin');

        expect(
            responseBody.crypto.network
        ).toBe('Ethereum');

        /**
         * GENERATED ID VALIDATION
         *
         * System should create
         * a positive numeric ID.
         */
        expect(responseBody.id)
            .toBeGreaterThan(0);
            expect(responseBody.id)
    .toBeTruthy();

    expect(responseBody.bank.cardExpire)
    .toBeDefined();

    expect(responseBody)
    .toMatchObject({

        firstName: 'Sangeeth',

        lastName: 'Kumar',

        role: 'user'

    });

    }
);