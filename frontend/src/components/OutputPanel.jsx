import React from 'react';

const OutputPanel = ({ result, error, loading }) => {
  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Output Panel</h2>
      
      {loading && (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Processing your code...</p>
        </div>
      )}

      {error && !loading && (
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-6">
          <h3 className="font-bold text-red-800 mb-3 text-lg flex items-center">
            ❌ Error:
          </h3>
          <pre className="text-red-700 font-mono text-sm whitespace-pre-wrap bg-red-100 p-3 rounded border border-red-200">
            {error}
          </pre>
        </div>
      )}

      {result && !loading && (
        <div className="space-y-6">
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
            <h3 className="font-bold text-green-800 mb-3 text-lg flex items-center">
              ✅ Program Output:
            </h3>
            <pre className="text-green-700 font-mono text-lg whitespace-pre-wrap bg-green-100 p-4 rounded font-bold border border-green-200">
              {result.output || '(no output)'}
            </pre>
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
            <h3 className="font-bold text-blue-800 mb-3 text-lg flex items-center">
              📝 Symbol Table (Variables):
            </h3>
            {result.variables && Object.keys(result.variables).length > 0 ? (
              <div className="font-mono text-base space-y-2 bg-blue-100 p-4 rounded border border-blue-200">
                {Object.entries(result.variables).map(([name, value]) => (
                  <div key={name} className="text-blue-700 font-semibold flex items-center">
                    <span className="text-blue-900 bg-blue-200 px-2 py-1 rounded mr-2">{name}</span>
                    <span className="text-gray-600">=</span>
                    <span className="text-blue-600 bg-blue-200 px-2 py-1 rounded ml-2">{value}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-blue-700 text-base bg-blue-100 p-4 rounded border border-blue-200">
                (no variables defined)
              </p>
            )}
          </div>
        </div>
      )}

      {!result && !error && !loading && (
        <div className="text-center py-12 text-gray-500">
          <div className="text-6xl mb-4">🚀</div>
          <p className="text-lg mb-2">Ready to execute your code!</p>
          <p className="text-sm text-gray-400">
            Write some BhavaniLang code and click "Run Code" to see the results here.
          </p>
        </div>
      )}
    </div>
  );
};

export default OutputPanel;