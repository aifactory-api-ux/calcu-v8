import { CalculationRequest, CalculationResponse, CalculationHistory } from '../types/CalculationRequest';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export async function calculate(data: CalculationRequest): Promise<CalculationResponse> {
  const response = await fetch(`${API_BASE_URL}/api/calculate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Calculation failed');
  }
  return response.json();
}

export async function getHistory(limit: number = 10, offset: number = 0): Promise<CalculationHistory[]> {
  const response = await fetch(`${API_BASE_URL}/api/history?limit=${limit}&offset=${offset}`);
  if (!response.ok) {
    throw new Error('Failed to fetch history');
  }
  return response.json();
}