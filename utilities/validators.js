/**
 * Utility functions for validation
 */

/**
 * Validate email
 * @param {string} email 
 * @returns {boolean} Is valid email
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password 
 * @returns {object} Validation result
 */
export function validatePassword(password) {
  const minLength = 6;
  const hasNumber = /\d/.test(password);
  const hasLetter = /[a-zA-Z]/.test(password);
  
  return {
    isValid: password.length >= minLength && hasNumber && hasLetter,
    errors: [
      password.length < minLength && `Password must be at least ${minLength} characters`,
      !hasNumber && 'Password must contain at least one number',
      !hasLetter && 'Password must contain at least one letter',
    ].filter(Boolean)
  };
}

/**
 * Validate required field
 * @param {any} value 
 * @returns {boolean} Is valid
 */
export function isRequired(value) {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined;
}
