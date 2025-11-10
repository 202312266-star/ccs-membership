import { useState, useEffect } from 'react';
import TransactionService from '@/services/TransactionService';

/**
 * Custom hook for transaction requests
 */
export function useTransactionRequest() {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch transactions
   */
  const fetchTransactions = async (username) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await TransactionService.getTransactions(username);
      setTransactions(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch transaction stats
   */
  const fetchStats = async (username) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await TransactionService.getStats(username);
      setStats(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create new transaction
   */
  const createTransaction = async (transactionData) => {
    setLoading(true);
    setError(null);
    
    try {
      const newTransaction = await TransactionService.createTransaction(transactionData);
      setTransactions(prev => [...prev, newTransaction]);
      return newTransaction;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    transactions,
    stats,
    loading,
    error,
    fetchTransactions,
    fetchStats,
    createTransaction,
  };
}
