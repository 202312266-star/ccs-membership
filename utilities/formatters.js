/**
 * Utility functions for formatting data
 */

/**
 * Format currency
 * @param {number} amount 
 * @returns {string} Formatted currency
 */
export function formatCurrency(amount) {
  return `${amount} PHP`;
}

/**
 * Format date
 * @param {string} dateString 
 * @returns {string} Formatted date
 */
export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Format status badge color
 * @param {string} status 
 * @returns {string} Tailwind CSS classes
 */
export function getStatusColor(status) {
  const colors = {
    completed: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    failed: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

/**
 * Capitalize first letter
 * @param {string} str 
 * @returns {string} Capitalized string
 */
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
