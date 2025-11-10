import { RequestService } from './RequestService';

/**
 * TransactionService - Handles transaction operations
 */
class TransactionService extends RequestService {
  constructor() {
    super('/api/transactions'); // Base URL for transaction endpoints
  }

  /**
   * Get transactions for a user
   * @param {string} username 
   * @returns {Promise} Array of transactions
   */
  async getTransactions(username) {
    // Mock implementation - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const user = this.getUserFromStorage();
        if (!user) {
          resolve([]);
          return;
        }

        const mockTransactions = user.orgs.map((org, index) => ({
          id: index + 1,
          org,
          amount: 100 + (index * 50),
          date: `2023-10-${String(index + 1).padStart(2, '0')}`,
          status: index % 2 === 0 ? 'completed' : 'pending'
        }));

        resolve(mockTransactions);
      }, 500);
    });
  }

  /**
   * Create a new transaction
   * @param {object} transactionData 
   * @returns {Promise} Created transaction
   */
  async createTransaction(transactionData) {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        const newTransaction = {
          id: Date.now(),
          ...transactionData,
          date: new Date().toISOString().split('T')[0],
          status: 'completed'
        };
        resolve(newTransaction);
      }, 2000);
    });
  }

  /**
   * Get transaction statistics
   * @param {string} username 
   * @returns {Promise} Transaction stats
   */
  async getStats(username) {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalSpent: 150,
          pendingPayments: 1,
          completedPayments: 2
        });
      }, 500);
    });
  }

  /**
   * Helper to get user from localStorage
   */
  getUserFromStorage() {
    if (typeof window === 'undefined') return null;
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  }
}

export default new TransactionService();
