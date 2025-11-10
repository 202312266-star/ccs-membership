import { RequestService } from './RequestService';

/**
 * AdminService - Handles admin operations
 */
class AdminService extends RequestService {
  constructor() {
    super('/api/admin'); // Base URL for admin endpoints
  }

  /**
   * Get all members
   * @returns {Promise} Array of members
   */
  async getMembers() {
    // Mock implementation - replace with actual API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockMembers = [
          { email: 'student1@ccs.edu.ph', orgs: ['ELITES', 'Student Council'] },
          { email: 'student2@ccs.edu.ph', orgs: ['SPECS'] },
          { email: 'student3@ccs.edu.ph', orgs: ['IMAGES', 'Student Council'] },
        ];
        resolve(mockMembers);
      }, 500);
    });
  }

  /**
   * Get revenue statistics
   * @returns {Promise} Revenue data
   */
  async getRevenue() {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          total: 450,
          monthly: 150,
          yearly: 1800
        });
      }, 500);
    });
  }

  /**
   * Get dashboard statistics
   * @returns {Promise} Dashboard stats
   */
  async getDashboardStats() {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          totalRevenue: 450,
          totalMembers: 3,
          pendingPayments: 2,
          completedPayments: 5
        });
      }, 500);
    });
  }
}

export default new AdminService();
