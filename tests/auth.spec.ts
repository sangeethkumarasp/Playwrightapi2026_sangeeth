import { test, expect } from '@playwright/test';

import { ApiClient } from '../src/clients/apiclient.js';
import { AuthService } from '../src/services/authservice.js';
import { TokenManager } from '../src/utils/tokenmanager.js';

test('Generate JWT Token', async ({ request }) => {

    const apiClient = new ApiClient(request);

    const authService = new AuthService(apiClient);

    const tokenManager = new TokenManager(authService);

    const token = await tokenManager.getToken();

    console.log('Generated Token:');

    console.log(token);

    expect(token).toBeTruthy();

});