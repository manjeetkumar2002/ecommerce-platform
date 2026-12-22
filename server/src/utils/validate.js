const validator = require("validator");

const createValidationError = (message) => {
    const error = new Error(message);
    error.statusCode = 400;
    return error;
};

const validateEmail = (email) => {
    if (!validator.isEmail(email)) {
        throw createValidationError("Invalid Email");
    }
};

const validatePassword = (password) => {
    if (!validator.isStrongPassword(password)) {
        throw createValidationError("Weak Password");
    }
};

const validate = (email, password) => {
    validateEmail(email);
    validatePassword(password);
};

module.exports = {
    validate,
    validatePassword
};