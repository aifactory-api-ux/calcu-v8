import { useState, useCallback } from 'react';
import { CalculationRequest, CalculationResponse, CalculationHistory } from '../types/CalculationRequest';

export interface UseCalculatorResult {
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
  result: number | null;
  cached: boolean;
  loading: boolean;
  error: string | null;
  history: CalculationHistory[];
  calculate: (data: CalculationRequest) => Promise<void>;
  fetchHistory: () => Promise<void>;
  setOperand1: (value: number) => void;
  setOperand2: (value: number) => void;
  setOperation: (op: 'add' | 'subtract') => void;
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export function useCalculator(): UseCalculatorResult {
  const [operand1, setOperand1] = useState<number>(0);
  const [operand2, setOperand2] = useState<number>(0);
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [result, setResult] = useState<number | null>(null);
  const [cached, setCached] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<CalculationHistory[]>([]);

  const calculate = useCallback(async (data: CalculationRequest) => {
    setLoading(true);
    setError(null);
    setCached(false);
    try {
      const response = await fetch(`${API_BASE_URL}/api/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Calculation failed');
      }
      const responseData: CalculationResponse = await response.json();
      setResult(responseData.result);
      setCached(responseData.cached);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/history?limit=10&offset=0`);
      if (!response.ok) {
        throw new Error('Failed to fetch history');
      }
      const data: CalculationHistory[] = await response.json();
      setHistory(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    operand1,
    operand2,
    operation,
    result,
    cached,
    loading,
    error,
    history,
    calculate,
    fetchHistory,
    setOperand1,
    setOperand2,
    setOperation,
  };
}