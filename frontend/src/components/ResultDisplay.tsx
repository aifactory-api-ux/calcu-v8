import React from 'react';

interface ResultDisplayProps {
  result: number | null;
  cached: boolean;
  loading: boolean;
  error: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({
  result,
  cached,
  loading,
  error,
}) => {
  if (loading) {
    return <div className="result-display" aria-busy="true">Loading...</div>;
  }

  if (error) {
    return (
      <div className="result-display error" role="alert" aria-live="polite">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="result-display" aria-live="polite" aria-atomic="true">
      {result !== null ? (
        <>
          <span className="result-value">Result: {result}</span>
          {cached && <span className="cached-badge">Cached</span>}
        </>
      ) : (
        <span className="result-placeholder">Enter values and press Calculate</span>
      )}
    </div>
  );
};

export default ResultDisplay;