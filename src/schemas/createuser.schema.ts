/**
 * Create User Response Schema
 *
 * Purpose:
 * -----------------------------------
 * Runtime contract validation for
 * POST /users/add response.
 *
 * Why do we need this?
 * -----------------------------------
 * Ensures:
 * - Required fields exist
 * - Data types are correct
 * - Nested objects follow the API contract
 * - Contract changes are detected immediately
 */
export const createUserSchema = {

    type: 'object',

    required: [
        'id',
        'firstName',
        'lastName',
        'email',
        'username',
        'address',
        'company',
        'bank',
        'crypto',
        'role'
    ],

    properties: {

        id: {
            type: 'number'
        },

        firstName: {
            type: 'string'
        },

        lastName: {
            type: 'string'
        },

        email: {
            type: 'string'
        },

        username: {
            type: 'string'
        },

        role: {
            type: 'string'
        },

        hair: {
            type: 'object',

            required: [
                'color',
                'type'
            ],

            properties: {
                color: {
                    type: 'string'
                },

                type: {
                    type: 'string'
                }
            }
        },

        address: {

            type: 'object',

            required: [
                'address',
                'city',
                'state',
                'postalCode',
                'country'
            ],

            properties: {

                address: {
                    type: 'string'
                },

                city: {
                    type: 'string'
                },

                state: {
                    type: 'string'
                },

                postalCode: {
                    type: 'string'
                },

                country: {
                    type: 'string'
                }

            }

        },

        company: {

            type: 'object',

            required: [
                'department',
                'name',
                'title'
            ],

            properties: {

                department: {
                    type: 'string'
                },

                name: {
                    type: 'string'
                },

                title: {
                    type: 'string'
                }

            }

        },

        bank: {

            type: 'object',

            required: [
                'cardExpire',
                'cardNumber',
                'cardType',
                'currency',
                'iban'
            ],

            properties: {

                cardExpire: {
                    type: 'string'
                },

                cardNumber: {
                    type: 'string'
                },

                cardType: {
                    type: 'string'
                },

                currency: {
                    type: 'string'
                },

                iban: {
                    type: 'string'
                }

            }

        },

        crypto: {

            type: 'object',

            required: [
                'coin',
                'wallet',
                'network'
            ],

            properties: {

                coin: {
                    type: 'string'
                },

                wallet: {
                    type: 'string'
                },

                network: {
                    type: 'string'
                }

            }

        }

    }

};