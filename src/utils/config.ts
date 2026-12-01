import dotenv from 'dotenv';

dotenv.config({
    path: './config/.env',
    override: true
});
console.log('CONFIG USERNAME =>', process.env.USERNAME);
console.log('CONFIG PASSWORD =>', process.env.PASSWORD);

export const config = {
    environment: process.env.ENVIRONMENT,
    baseUrl: process.env.BASE_URL,

    username: process.env.USERNAME,
    password: process.env.PASSWORD
};