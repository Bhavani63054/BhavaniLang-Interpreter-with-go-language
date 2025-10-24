import React from 'react';

const Editor = ({ code, setCode, onParse, onRun, loading }) => {
  const examples = {
    basic: `let x = 5;
let y = x * 2 + 3;
print(y - 1);`,
    arithmetic: `let a = 10;
let b = 3;
print(a + b);
print(a - b);
print(a * b);
print(a / b);`,
    complex: `let x = 2;
let y = (x + 3) * 4;
let z = y - x * 5;
print(z);`,
    boolean: `let a = 5;
let b = 10;
print(a < b);
print(a == b);
print(a != b);`
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-gray-800">💻 Code Editor</h2>
        <div className="flex flex-wrap gap-2">
          {Object.entries(examples).map(([name, exampleCode]) => (
            <button
              key={name}
              onClick={() => setCode(exampleCode)}
              className="px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors capitalize font-medium"
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="w-full h-64 p-4 border-2 border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-800 font-mono text-sm leading-relaxed"
        placeholder="Enter your BhavaniLang code here..."
        spellCheck="false"
      />
      
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <button
          onClick={onParse}
          disabled={loading}
          className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Parsing...
            </>
          ) : (
            <>🔍 Parse Code</>
          )}
        </button>
        <button
          onClick={onRun}
          disabled={loading}
          className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold text-lg flex items-center justify-center"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Running...
            </>
          ) : (
            <>▶️ Run Code</>
          )}
        </button>
      </div>
    </div>
  );
};

export default Editor;