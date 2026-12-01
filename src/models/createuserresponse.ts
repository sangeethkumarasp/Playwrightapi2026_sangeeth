import { CreateUserRequest } from './createuserrequest.js';

/**
 * Represents the response returned by POST /users/add.
 */
export interface CreateUserResponse extends CreateUserRequest {

    id: number;

    role: string;

}
