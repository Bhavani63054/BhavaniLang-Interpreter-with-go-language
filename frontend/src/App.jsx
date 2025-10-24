import React, { useState, useEffect } from 'react';
import './App.css';

import Editor from './components/Editor';
import ASTViewer from './components/ASTViewer';
import OutputPanel from './components/OutputPanel';
import apiService from './Api';

function App() {
  const [code, setCode] = useState(`let x = 5;
let y = x * 2 + 3;
print(y - 1);`);
  const [ast, setAst] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [serverStatus, setServerStatus] = useState('checking');

  // Check server health on mount
  useEffect(() => {
    checkServerHealth();
  }, []);

  // Auto-run on component mount to show initial output
  useEffect(() => {
    if (serverStatus === 'healthy') {
      handleRun();
    }
  }, [serverStatus]);

  const checkServerHealth = async () => {
    try {
      const health = await apiService.healthCheck();
      setServerStatus(health.status === 'healthy' ? 'healthy' : 'error');
    } catch (error) {
      setServerStatus('error');
    }
  };

  const handleParse = async () => {
    if (serverStatus !== 'healthy') {
      setError('Server is not available. Please check if the Go backend is running on port 8080.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const response = await apiService.parse(code);
      if (response.success) {
        setAst(response.ast);
      } else {
        setError(response.error);
        setAst(null);
      }
    } catch (err) {
      setError(err.message);
      setAst(null);
    } finally {
      setLoading(false);
    }
  };

  const handleRun = async () => {
    if (serverStatus !== 'healthy') {
      setError('Server is not available. Please check if the Go backend is running on port 8080.');
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      // Parse first
      const parseResponse = await apiService.parse(code);
      if (parseResponse.success) {
        setAst(parseResponse.ast);
        
        // Then evaluate
        const evalResponse = await apiService.evaluate(code);
        if (evalResponse.success) {
          setResult(evalResponse);
        } else {
          setError(evalResponse.error);
        }
      } else {
        setError(parseResponse.error);
        setAst(null);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              🚀 BhavaniLang Interpreter
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Professional code editor with real-time AST visualization
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium">✨ Real-time Parsing</span>
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-medium">🌳 Visual AST Tree</span>
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-medium">⚡ Instant Execution</span>
              <span className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-medium">📱 Responsive Design</span>
            </div>
          </div>
        </div>
      </header>

      {/* Server Status Indicator */}
      {serverStatus !== 'healthy' && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mx-6 mb-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-yellow-400">⚠️</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Backend Server Status:</strong> {serverStatus === 'checking' ? 'Checking...' : 'Disconnected'}
                {serverStatus === 'error' && (
                  <span className="block mt-1">
                    Make sure the Go backend server is running on port 8080. 
                    <button 
                      onClick={checkServerHealth}
                      className="ml-2 text-yellow-800 underline hover:text-yellow-900"
                    >
                      Retry Connection
                    </button>
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <main className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Editor 
              code={code} 
              setCode={setCode} 
              onParse={handleParse}
              onRun={handleRun}
              loading={loading}
            />
            <OutputPanel result={result} error={error} loading={loading} />
          </div>

          {ast && (
            <div className="mb-8">
              <ASTViewer ast={ast} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-4">BhavaniLang Interpreter</h3>
          <p className="text-gray-300 mb-6">
            A professional-grade code interpreter with visual AST representation
          </p>
          <div className="flex justify-center space-x-6 text-sm">
            <span className="bg-gray-700 px-3 py-1 rounded">Built with React + Vite</span>
            <span className="bg-gray-700 px-3 py-1 rounded">Powered by Go</span>
            <span className="bg-gray-700 px-3 py-1 rounded">Open Source Ready</span>
          </div>
          <div className="mt-4 text-xs text-gray-400">
            Server Status: <span className={serverStatus === 'healthy' ? 'text-green-400' : 'text-red-400'}>
              {serverStatus === 'healthy' ? '🟢 Connected' : '🔴 Disconnected'}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;