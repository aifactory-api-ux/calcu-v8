import React from 'react';
import { CalculationHistory } from '../types/CalculationRequest';

interface HistoryListProps {
  history: CalculationHistory[];
  loading: boolean;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, loading }) => {
  if (loading) {
    return <div className="history-list" aria-busy="true">Loading history...</div>;
  }

  if (history.length === 0) {
    return <div className="history-list empty">No calculation history</div>;
  }

  return (
    <div className="history-list">
      <h2>History</h2>
      <ul>
        {history.map((item) => (
          <li key={item.id}>
            {item.operand1} {item.operation === 'add' ? '+' : '-'} {item.operand2} = {item.result}
            <span className="timestamp">{new Date(item.created_at).toLocaleString()}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HistoryList;