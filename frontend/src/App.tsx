import React, { useEffect } from 'react';
import { useCalculator } from './hooks/useCalculator';
import CalculatorForm from './components/CalculatorForm';
import ResultDisplay from './components/ResultDisplay';
import HistoryList from './components/HistoryList';
import './styles/calculator.css';

const App: React.FC = () => {
  const {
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
  } = useCalculator();

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Calculator</h1>
      </header>
      <main className="app-main">
        <CalculatorForm
          operand1={operand1}
          operand2={operand2}
          operation={operation}
          onOperand1Change={setOperand1}
          onOperand2Change={setOperand2}
          onOperationChange={setOperation}
          onSubmit={calculate}
          loading={loading}
          error={error}
        />
        <ResultDisplay
          result={result}
          cached={cached}
          loading={loading}
          error={error}
        />
        <HistoryList
          history={history}
          loading={loading}
        />
      </main>
    </div>
  );
};

export default App;