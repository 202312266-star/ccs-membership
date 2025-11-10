import { RequestService } from './RequestService';

/**
 * AuthService - Handles authentication operations
 */
class AuthService extends RequestService {
  constructor() {
    super('/api/auth'); // Base URL for auth endpoints
  }

  /**
   * Login user
   * @param {string} username 
   * @param {string} password 
   * @returns {Promise} User data
   */
  async login(username, password) {
    // Mock implementation - replace with actual API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const mockAccounts = {
          admin: { password: 'admin123', role: 'admin', orgs: [], redirect: '/admin/dashboard' },
          bsit: { password: 'bsit123', role: 'student', orgs: ['ELITES', 'Student Council'], redirect: '/dashboard' },
          bscs: { password: 'bscs123', role: 'student', orgs: ['SPECS', 'Student Council'], redirect: '/dashboard' },
          bsemc: { password: 'bsemc123', role: 'student', orgs: ['IMAGES', 'Student Council'], redirect: '/dashboard' },
        };

        const account = mockAccounts[username.toLowerCase()];
        if (account && account.password === password) {
          const userData = { 
            username, 
            role: account.role, 
            orgs: account.orgs,
            redirect: account.redirect
          };
          resolve(userData);
        } else {
          reject(new Error('Invalid username or password'));
        }
      }, 500);
    });
  }

  /**
   * Logout user
   */
  async logout() {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 300);
    });
  }

  /**
   * Get current user from localStorage
   */
  getCurrentUser() {
    if (typeof window === 'undefined') return null;
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  }

  /**
   * Save user to localStorage
   */
  saveUser(userData) {
    if (typeof window === 'undefined') return;
    localStorage.setItem('user', JSON.stringify(userData));
  }

  /**
   * Remove user from localStorage
   */
  removeUser() {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('user');
  }
}

export default new AuthService();
