package api

import (
	"encoding/json"
	"net/http"
	"strings"

	"minilang/evaluator"
	"minilang/parser"
)

// Request/Response structures
type ParseRequest struct {
	Code string `json:"code"`
}

type ParseResponse struct {
	Success bool        `json:"success"`
	AST     interface{} `json:"ast,omitempty"`
	Error   string      `json:"error,omitempty"`
}

type EvaluateRequest struct {
	Code string `json:"code"`
}

type EvaluateResponse struct {
	Success   bool           `json:"success"`
	Output    string         `json:"output,omitempty"`
	Variables map[string]int `json:"variables,omitempty"`
	Error     string         `json:"error,omitempty"`
}

type HealthResponse struct {
	Status  string `json:"status"`
	Message string `json:"message"`
}

// Convert AST to JSON-serializable format matching the expected output
func astToJSON(node parser.Node) interface{} {
	switch n := node.(type) {
	case *parser.Program:
		statements := make([]interface{}, len(n.Statements))
		for i, stmt := range n.Statements {
			statements[i] = astToJSON(stmt)
		}
		return map[string]interface{}{
			"type":       "Program",
			"statements": statements,
		}
	case *parser.LetStatement:
		return map[string]interface{}{
			"type":       "LetStatement",
			"identifier": n.Identifier,
			"value":      astToJSON(n.Value),
		}
	case *parser.PrintStatement:
		return map[string]interface{}{
			"type":       "PrintStatement",
			"expression": astToJSON(n.Expression),
		}
	case *parser.ExpressionStatement:
		return map[string]interface{}{
			"type":       "ExpressionStatement",
			"expression": astToJSON(n.Expression),
		}
	case *parser.Identifier:
		return map[string]interface{}{
			"type":  "Identifier",
			"value": n.Value,
		}
	case *parser.IntegerLiteral:
		return map[string]interface{}{
			"type":  "IntegerLiteral",
			"value": n.Value,
		}
	case *parser.BooleanLiteral:
		return map[string]interface{}{
			"type":  "BooleanLiteral",
			"value": n.Value,
		}
	case *parser.InfixExpression:
		return map[string]interface{}{
			"type":     "InfixExpression",
			"operator": n.Operator,
			"left":     astToJSON(n.Left),
			"right":    astToJSON(n.Right),
		}
	default:
		return map[string]interface{}{
			"type": "Unknown",
		}
	}
}

// ParseHandler handles code parsing requests
func ParseHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if r.Method != "POST" {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req ParseRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	l := parser.NewLexer(req.Code)
	p := parser.NewParser(l)
	program := p.ParseProgram()

	if len(p.Errors()) > 0 {
		response := ParseResponse{
			Success: false,
			Error:   strings.Join(p.Errors(), ", "),
		}
		json.NewEncoder(w).Encode(response)
		return
	}

	response := ParseResponse{
		Success: true,
		AST:     astToJSON(program),
	}
	json.NewEncoder(w).Encode(response)
}

// EvaluateHandler handles code evaluation requests
func EvaluateHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if r.Method != "POST" {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req EvaluateRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	l := parser.NewLexer(req.Code)
	p := parser.NewParser(l)
	program := p.ParseProgram()

	if len(p.Errors()) > 0 {
		response := EvaluateResponse{
			Success: false,
			Error:   strings.Join(p.Errors(), ", "),
		}
		json.NewEncoder(w).Encode(response)
		return
	}

	eval := evaluator.NewEvaluator()
	result := eval.Eval(program)

	if result.Type() == evaluator.ERROR_OBJ {
		response := EvaluateResponse{
			Success: false,
			Error:   result.(*evaluator.Error).Message,
		}
		json.NewEncoder(w).Encode(response)
		return
	}

	output := strings.Join(eval.GetOutput(), "\n")
	if len(eval.GetOutput()) > 0 {
		output += "\n"
	}

	response := EvaluateResponse{
		Success:   true,
		Output:    output,
		Variables: eval.GetEnvironment().GetStore(), // Symbol table as map[string]int
	}
	json.NewEncoder(w).Encode(response)
}

// HealthHandler handles health check requests
func HealthHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	response := HealthResponse{
		Status:  "healthy",
		Message: "MiniLang Backend is running successfully",
	}
	json.NewEncoder(w).Encode(response)
}