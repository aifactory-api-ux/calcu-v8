import React from 'react';
import { CalculationRequest } from '../types/CalculationRequest';

interface CalculatorFormProps {
  operand1: number;
  operand2: number;
  operation: 'add' | 'subtract';
  onOperand1Change: (value: number) => void;
  onOperand2Change: (value: number) => void;
  onOperationChange: (op: 'add' | 'subtract') => void;
  onSubmit: (data: CalculationRequest) => void;
  loading: boolean;
  error: string | null;
}

const CalculatorForm: React.FC<CalculatorFormProps> = ({
  operand1,
  operand2,
  operation,
  onOperand1Change,
  onOperand2Change,
  onOperationChange,
  onSubmit,
  loading,
  error,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ operand1, operand2, operation });
  };

  return (
    <form className="calculator-form" onSubmit={handleSubmit}>
      {error && <div className="error-message" role="alert">{error}</div>}
      <div className="form-group">
        <label htmlFor="operand1">Operand 1</label>
        <input
          id="operand1"
          type="number"
          value={operand1}
          onChange={(e) => onOperand1Change(parseFloat(e.target.value) || 0)}
          disabled={loading}
          aria-describedby="operand1-desc"
        />
      </div>
      <div className="form-group">
        <label htmlFor="operation">Operation</label>
        <select
          id="operation"
          value={operation}
          onChange={(e) => onOperationChange(e.target.value as 'add' | 'subtract')}
          disabled={loading}
        >
          <option value="add">+ (Add)</option>
          <option value="subtract">- (Subtract)</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="operand2">Operand 2</label>
        <input
          id="operand2"
          type="number"
          value={operand2}
          onChange={(e) => onOperand2Change(parseFloat(e.target.value) || 0)}
          disabled={loading}
          aria-describedby="operand2-desc"
        />
      </div>
      <button type="submit" disabled={loading} aria-busy={loading}>
        {loading ? 'Calculating...' : 'Calculate'}
      </button>
    </form>
  );
};

export default CalculatorForm;