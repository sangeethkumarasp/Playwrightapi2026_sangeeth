/**
 * CreateUserRequest
 *
 * Represents request payload
 * for POST /users/add API.
 */
export interface CreateUserRequest {

    firstName: string;

    lastName: string;

    maidenName: string;

    age: number;

    gender: string;

    email: string;

    phone: string;

    username: string;

    password: string;

    birthDate: string;

    bloodGroup: string;

    height: number;

    weight: number;

    eyeColor: string;

    hair: {
        color: string;
        type: string;
    };

    address: {
        address: string;
        city: string;
        state: string;
        stateCode: string;
        postalCode: string;
        coordinates: {
            lat: number | null;
            lng: number | null;
        };
        country: string;
    };

    bank: {
        cardExpire: string;
        cardNumber: string;
        cardType: string;
        currency: string;
        iban: string;
    };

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
            coordinates: {
                lat: number | null;
                lng: number | null;
            };
            country: string;
        };
    };

    crypto: {
        coin: string;
        wallet: string;
        network: string;
    };

}