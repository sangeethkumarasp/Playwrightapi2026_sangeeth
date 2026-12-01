import { test, expect } from '@playwright/test';
import { userSchema }
    from '../src/schemas/user.schema.js';
    import { User } from '../src/models/users.js';

import { SchemaValidator }
    from '../src/utils/schemavalidator.js';
import { ApiClient } from '../src/clients/apiclient.js';
import { AuthService } from '../src/services/authservice.js';
import { TokenManager } from '../src/utils/tokenmanager.js';
import { UserService } from '../src/services/userservice.js';

test('Get Authenticated User', async ({ request }) => {

    const apiClient = new ApiClient(request);

    const authService = new AuthService(apiClient);

    const tokenManager = new TokenManager(authService);

    const userService = new UserService(
        apiClient,
        tokenManager
    );

    const response =
        await userService.getCurrentUser();

    expect(response.status()).toBe(200);

    const responseBody: User =
    await response.json();
    SchemaValidator.validate(
        userSchema,
        responseBody
    );

    console.log(responseBody);

    expect(responseBody.username)
    .toBe('emilys');

expect(responseBody.role)
    .toBe('admin');

expect(responseBody.email)
    .toBe('emily.johnson@x.dummyjson.com');

    expect(responseBody.hair.color)
    .toBe('Brown');

expect(responseBody.hair.type)
    .toBe('Curly');
    expect(responseBody.address.city)
    .toBe('Phoenix');

expect(responseBody.address.country)
    .toBe('United States');
    expect(responseBody.company.department)
    .toBe('Engineering');

expect(responseBody.company.title)
    .toBe('Sales Manager');
    expect(responseBody.crypto.coin)
    .toBe('Bitcoin');

expect(responseBody.crypto.network)
    .toBe('Ethereum (ERC20)');

});