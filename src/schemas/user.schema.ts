/**
 * User Response Schema
 *
 * Used for contract validation.
 */
export const userSchema = {

    type: 'object',

    required: [
        'id',
        'username',
        'email',
        'firstName',
        'lastName'
    ],

    properties: {

        id: {
            type: 'number'
        },

        username: {
            type: 'string'
        },

        email: {
            type: 'string'
        },

        firstName: {
            type: 'string'
        },

        lastName: {
            type: 'string'
        },

        gender: {
            type: 'string'
        },

        image: {
            type: 'string'
        }

    }

};