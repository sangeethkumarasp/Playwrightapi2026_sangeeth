/**
 * User
 *
 * Represents authenticated user returned
 * by GET /auth/me endpoint.
 *
 * Purpose:
 * - Strong typing
 * - IntelliSense support
 * - Compile-time validation
 * - Easier response assertions
 */
export interface User {

    id: number;

    firstName: string;

    lastName: string;

    email: string;

    username: string;

    role: string;

    age: number;

    gender: string;

    phone: string;

    image: string;

    bloodGroup: string;

    eyeColor: string;

    /**
     * Hair Information
     */
    hair: {

        color: string;

        type: string;

    };

    /**
     * User Address Information
     */
    address: {

        address: string;

        city: string;

        state: string;

        stateCode: string;

        postalCode: string;

        country: string;

        coordinates: {

            lat: number;

            lng: number;

        };

    };

    /**
     * Company Information
     */
    company: {

        department: string;

        name: string;

        title: string;

        address: {

            address: string;

            city: string;

            state: string;

            stateCode: string;

            postalCode: string;

            country: string;

        };

    };

    /**
     * Banking Information
     */
    bank: {

        cardExpire: string;

        cardNumber: string;

        cardType: string;

        currency: string;

        iban: string;

    };

    /**
     * Crypto Information
     */
    crypto: {

        coin: string;

        wallet: string;

        network: string;

    };

}