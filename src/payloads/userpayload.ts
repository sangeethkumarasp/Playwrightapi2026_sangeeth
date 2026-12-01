import { CreateUserRequest }
from '../models/createuserrequest.js';

/**
 * UserPayload
 *
 * Responsible for creating
 * user payloads.
 */
export class UserPayload {

    /**
     * Returns default Create User payload.
     *
     * Any field can be overridden by passing
     * custom values through overrides object.
     *
     * Example:
     *
     * UserPayload.createUserPayload({
     *    firstName: 'John'
     * });
     */
    static createUserPayload(
        overrides: Partial<CreateUserRequest> = {}
    ): CreateUserRequest {

        const defaultPayload: CreateUserRequest = {

            firstName: 'Sangeeth',

            lastName: 'Kumar',

            maidenName: 'Raj',

            age: 29,

            gender: 'male',

            email: 'sangeeth.kumar@test.com',

            phone: '+91 9876543210',

            username: 'sangeeth29',

            password: 'Password@123',

            birthDate: '1997-05-20',

            bloodGroup: 'O+',

            height: 178,

            weight: 75,

            eyeColor: 'Brown',

            hair: {
                color: 'Black',
                type: 'Straight'
            },

            address: {
                address: '123 Main Street',
                city: 'Coimbatore',
                state: 'Tamil Nadu',
                stateCode: '',
                postalCode: '641001',
                coordinates: {
                    lat: null,
                    lng: null
                },
                country: 'India'
            },

            bank: {
                cardExpire: '05/30',
                cardNumber: '1234567890123456',
                cardType: 'Visa',
                currency: 'INR',
                iban: 'IN123456789'
            },

            company: {
                department: 'Engineering',
                name: 'ABC Technologies',
                title: 'Senior Automation Engineer',
                address: {
                    address: '',
                    city: '',
                    state: '',
                    stateCode: '',
                    postalCode: '',
                    coordinates: {
                        lat: null,
                        lng: null
                    },
                    country: ''
                }
            },

            crypto: {
                coin: 'Bitcoin',
                wallet: 'wallet123456',
                network: 'Ethereum'
            }

        };

        return {
            ...defaultPayload,
            ...overrides
        };

    }

}