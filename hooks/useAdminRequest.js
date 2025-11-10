import { useState } from 'react';
import AdminService from '@/services/AdminService';

/**
 * Custom hook for admin requests
 */
export function useAdminRequest() {
  const [members, setMembers] = useState([]);
  const [revenue, setRevenue] = useState(null);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch all members
   */
  const fetchMembers = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await AdminService.getMembers();
      setMembers(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch revenue data
   */
  const fetchRevenue = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await AdminService.getRevenue();
      setRevenue(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch dashboard statistics
   */
  const fetchDashboardStats = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await AdminService.getDashboardStats();
      setDashboardStats(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    members,
    revenue,
    dashboardStats,
    loading,
    error,
    fetchMembers,
    fetchRevenue,
    fetchDashboardStats,
  };
}
