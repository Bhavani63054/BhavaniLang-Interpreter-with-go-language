import React, { useState } from 'react';

const ASTViewer = ({ ast }) => {
  const [collapsed, setCollapsed] = useState(new Set());

  if (!ast) return null;

  const toggleCollapse = (nodeId) => {
    const newCollapsed = new Set(collapsed);
    if (newCollapsed.has(nodeId)) {
      newCollapsed.delete(nodeId);
    } else {
      newCollapsed.add(nodeId);
    }
    setCollapsed(newCollapsed);
  };

  const renderNode = (node, depth = 0, nodeId = '') => {
    const currentNodeId = nodeId || `${node.type}-${Math.random()}`;
    const isCollapsed = collapsed.has(currentNodeId);

    const getNodeInfo = (node) => {
      switch (node.type) {
        case 'Program':
          return { label: 'Program', details: `${node.statements?.length || 0} statements`, color: 'purple' };
        case 'LetStatement':
          return { label: 'LetStatement', details: `Variable: ${node.identifier}`, color: 'blue' };
        case 'PrintStatement':
          return { label: 'PrintStatement', details: 'Output statement', color: 'green' };
        case 'ExpressionStatement':
          return { label: 'ExpressionStatement', details: 'Expression wrapper', color: 'indigo' };
        case 'InfixExpression':
          return { label: 'InfixExpression', details: `Operator: ${node.operator}`, color: 'orange' };
        case 'IntegerLiteral':
          return { label: 'IntegerLiteral', details: `Value: ${node.value}`, color: 'gray' };
        case 'BooleanLiteral':
          return { label: 'BooleanLiteral', details: `Value: ${node.value}`, color: 'yellow' };
        case 'Identifier':
          return { label: 'Identifier', details: `Name: ${node.value}`, color: 'pink' };
        default:
          return { label: node.type || 'Unknown', details: null, color: 'gray' };
      }
    };

    const getChildren = (node) => {
      const children = [];
      
      if (node.type === 'Program' && node.statements) {
        return node.statements;
      }
      
      if (node.type === 'LetStatement') {
        if (node.value) children.push(node.value);
        return children;
      }
      
      if (node.type === 'PrintStatement' && node.expression) {
        return [node.expression];
      }
      
      if (node.type === 'InfixExpression') {
        if (node.left) children.push(node.left);
        if (node.right) children.push(node.right);
        return children;
      }
      
      if (node.type === 'ExpressionStatement' && node.expression) {
        return [node.expression];
      }
      
      return [];
    };

    const nodeInfo = getNodeInfo(node);
    const children = getChildren(node);
    const hasChildren = children.length > 0;

    const colorClasses = {
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      orange: 'bg-orange-100 text-orange-800 border-orange-200',
      pink: 'bg-pink-100 text-pink-800 border-pink-200',
      gray: 'bg-gray-100 text-gray-800 border-gray-200',
      indigo: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      yellow: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    };

    return (
      <div key={currentNodeId} className="select-none">
        <div className="flex items-start group py-2">
          {hasChildren && (
            <button
              onClick={() => toggleCollapse(currentNodeId)}
              className="mr-3 w-6 h-6 flex items-center justify-center text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full mt-1 transition-colors"
            >
              {isCollapsed ? '▶️' : '🔽'}
            </button>
          )}
          {!hasChildren && <div className="w-9"></div>}
          
          <div className="flex-1">
            <div className={`inline-block px-3 py-2 rounded-lg text-sm font-semibold border ${colorClasses[nodeInfo.color]}`}>
              {nodeInfo.label}
            </div>
            
            {nodeInfo.details && (
              <div className="text-sm text-gray-600 mt-2 ml-1 font-medium">
                {nodeInfo.details}
              </div>
            )}
          </div>
        </div>
        
        {hasChildren && !isCollapsed && (
          <div className="ml-9 border-l-2 border-gray-200 pl-6 mt-1">
            {children.map((child, index) => (
              <div key={index} className="mb-2">
                {renderNode(child, depth + 1, `${currentNodeId}-${index}`)}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🌳 AST Viewer</h2>
      <div className="mb-4 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
        <strong>Abstract Syntax Tree:</strong> Visual representation of your code's structure. 
        Click the arrows to expand/collapse nodes.
      </div>
      <div className="bg-gray-50 rounded-lg p-6 overflow-auto max-h-96 border-2 border-gray-200">
        {renderNode(ast)}
      </div>
      <div className="mt-4 text-xs text-gray-500 text-center">
        💡 Each node represents a different part of your code's syntax structure
      </div>
    </div>
  );
};

export default ASTViewer;