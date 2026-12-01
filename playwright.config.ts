import dotenv from 'dotenv';
import { defineConfig } from '@playwright/test';

dotenv.config({
  path: './config/.env'
});

export default defineConfig({
  testDir: './tests',
      reporter: [
        ['html']
    ],


  use: {
    baseURL: process.env.BASE_URL,
     trace: 'retain-on-failure',

        screenshot: 'only-on-failure',

        video: 'retain-on-failure'
  }
});