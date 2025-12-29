import { body } from "express-validator";

export const CitizenRegisterValidators = [
    body("email").isEmail().withMessage('Invalid email'),
    body("name").isLength({min:3}).withMessage("name must be at least 3 characters long"),
    body("password").isLength({min:6}).withMessage("password must be at least 6 characters long"),
    body("phone").optional().matches(/^\+?[\d\s-]+$/).withMessage("Invalid phone number format"),
    body("dateOfBirth").optional().isISO8601().toDate().withMessage("Invalid date format"),
    body("address.street").optional().isString().withMessage("Street must be a string"),
    body("address.city").optional().isString().withMessage("City must be a string"),
    body("address.state").optional().isString().withMessage("State must be a string"),
    body("address.zipCode").optional().isString().withMessage("Zip code must be a string")
]

export const CitizenLoginValidators = [
    body("email").isEmail().withMessage("Invalid email"),
    body("password").isLength({min:6}).withMessage("password must be at least 6 cheracter long")
]