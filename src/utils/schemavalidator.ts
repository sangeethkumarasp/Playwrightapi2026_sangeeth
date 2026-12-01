import { Ajv } from 'ajv';

const ajv = new Ajv({
    allErrors: true
});


/**
 * SchemaValidator
 *
 * Purpose:
 * ----------------------------------
 * Centralized utility responsible for
 * validating API response payloads
 * against JSON schemas.
 *
 * Why do we need this?
 * ----------------------------------
 * Example:
 *
 * API Response:
 *
 * {
 *   "id": 1,
 *   "username": "emilys"
 * }
 *
 * Instead of validating each field manually:
 *
 * expect(responseBody.id).toBeDefined();
 * expect(responseBody.username).toBeDefined();
 *
 * AJV validates the complete contract
 * using a schema definition.
 *
 * Benefits:
 * ----------------------------------
 * - Contract validation
 * - Detects missing fields
 * - Detects incorrect data types
 * - Detects API contract changes
 * - Reusable across all APIs
 */
export class SchemaValidator {

    /**
     * Validate response payload
     * against supplied schema.
     *
     * Parameters:
     * ----------------------------------
     * schema
     *      JSON schema definition
     *
     * data
     *      Actual API response body
     *
     * Returns:
     * ----------------------------------
     * true
     *      Validation successful
     *
     * Throws:
     * ----------------------------------
     * Error
     *      Validation failure details
     */
    static validate(
        schema: object,
        data: unknown
    ): boolean {

        /**
         * Compile schema into
         * validation function.
         */
        const validate = ajv.compile(schema);

        /**
         * Execute schema validation.
         */
        const valid = validate(data);

        /**
         * Validation failed.
         */
        if (!valid) {

            throw new Error(
                `Schema Validation Failed: ${JSON.stringify(validate.errors, null, 2)}`
            );

        }

        /**
         * Validation successful.
         */
        return true;

    }

}