package evaluator

import (
	"fmt"
	"minilang/parser"
)

// Object represents objects in our language
type Object interface {
	Type() ObjectType
	Inspect() string
}

// ObjectType represents the type of objects
type ObjectType string

const (
	INTEGER_OBJ ObjectType = "INTEGER"
	BOOLEAN_OBJ ObjectType = "BOOLEAN"
	NULL_OBJ    ObjectType = "NULL"
	ERROR_OBJ   ObjectType = "ERROR"
)

// Integer object
type Integer struct {
	Value int64
}

func (i *Integer) Inspect() string  { return fmt.Sprintf("%d", i.Value) }
func (i *Integer) Type() ObjectType { return INTEGER_OBJ }

// Boolean object
type Boolean struct {
	Value bool
}

func (b *Boolean) Inspect() string  { return fmt.Sprintf("%t", b.Value) }
func (b *Boolean) Type() ObjectType { return BOOLEAN_OBJ }

// Null object
type Null struct{}

func (n *Null) Inspect() string  { return "null" }
func (n *Null) Type() ObjectType { return NULL_OBJ }

// Error object
type Error struct {
	Message string
}

func (e *Error) Inspect() string  { return "ERROR: " + e.Message }
func (e *Error) Type() ObjectType { return ERROR_OBJ }

// Environment for variable storage (symbol table)
type Environment struct {
	store map[string]int // Symbol table as map[string]int
}

// NewEnvironment creates a new environment
func NewEnvironment() *Environment {
	return &Environment{store: make(map[string]int)}
}

// Get retrieves a value from the environment
func (e *Environment) Get(name string) (int, bool) {
	value, ok := e.store[name]
	return value, ok
}

// Set stores a value in the environment
func (e *Environment) Set(name string, val int) {
	e.store[name] = val
}

// GetStore returns the environment store
func (e *Environment) GetStore() map[string]int {
	return e.store
}

var (
	NULL  = &Null{}
	TRUE  = &Boolean{Value: true}
	FALSE = &Boolean{Value: false}
)

// Evaluator represents the evaluator
type Evaluator struct {
	env    *Environment
	output []string
}

// NewEvaluator creates a new evaluator
func NewEvaluator() *Evaluator {
	return &Evaluator{
		env:    NewEnvironment(),
		output: []string{},
	}
}

// Eval evaluates a node and returns an object
func (e *Evaluator) Eval(node parser.Node) Object {
	switch node := node.(type) {
	case *parser.Program:
		return e.evalProgram(node.Statements)
	case *parser.LetStatement:
		val := e.Eval(node.Value)
		if isError(val) {
			return val
		}
		// Convert to integer for symbol table
		if intObj, ok := val.(*Integer); ok {
			e.env.Set(node.Identifier, int(intObj.Value))
			return intObj
		}
		return newError("cannot assign non-integer value to variable")
	case *parser.PrintStatement:
		val := e.Eval(node.Expression)
		if isError(val) {
			return val
		}
		e.output = append(e.output, val.Inspect())
		return val
	case *parser.ExpressionStatement:
		return e.Eval(node.Expression)
	case *parser.IntegerLiteral:
		return &Integer{Value: node.Value}
	case *parser.BooleanLiteral:
		return nativeBoolToBooleanObject(node.Value)
	case *parser.Identifier:
		return e.evalIdentifier(node)
	case *parser.InfixExpression:
		left := e.Eval(node.Left)
		if isError(left) {
			return left
		}
		right := e.Eval(node.Right)
		if isError(right) {
			return right
		}
		return e.evalInfixExpression(node.Operator, left, right)
	default:
		return newError("unknown node type: %T", node)
	}
}

func (e *Evaluator) evalProgram(stmts []parser.Statement) Object {
	var result Object

	for _, statement := range stmts {
		result = e.Eval(statement)

		if result != nil && result.Type() == ERROR_OBJ {
			return result
		}
	}

	return result
}

func (e *Evaluator) evalIdentifier(node *parser.Identifier) Object {
	val, ok := e.env.Get(node.Value)
	if !ok {
		return newError("identifier not found: " + node.Value)
	}
	return &Integer{Value: int64(val)}
}

func (e *Evaluator) evalInfixExpression(operator string, left, right Object) Object {
	switch {
	case left.Type() == INTEGER_OBJ && right.Type() == INTEGER_OBJ:
		return e.evalIntegerInfixExpression(operator, left, right)
	case operator == "==":
		return nativeBoolToBooleanObject(left == right)
	case operator == "!=":
		return nativeBoolToBooleanObject(left != right)
	case left.Type() != right.Type():
		return newError("type mismatch: %s %s %s", left.Type(), operator, right.Type())
	default:
		return newError("unknown operator: %s %s %s", left.Type(), operator, right.Type())
	}
}

func (e *Evaluator) evalIntegerInfixExpression(operator string, left, right Object) Object {
	leftVal := left.(*Integer).Value
	rightVal := right.(*Integer).Value

	switch operator {
	case "+":
		return &Integer{Value: leftVal + rightVal}
	case "-":
		return &Integer{Value: leftVal - rightVal}
	case "*":
		return &Integer{Value: leftVal * rightVal}
	case "/":
		if rightVal == 0 {
			return newError("division by zero")
		}
		return &Integer{Value: leftVal / rightVal}
	case "<":
		return nativeBoolToBooleanObject(leftVal < rightVal)
	case ">":
		return nativeBoolToBooleanObject(leftVal > rightVal)
	case "==":
		return nativeBoolToBooleanObject(leftVal == rightVal)
	case "!=":
		return nativeBoolToBooleanObject(leftVal != rightVal)
	default:
		return newError("unknown operator: %s", operator)
	}
}

func nativeBoolToBooleanObject(input bool) *Boolean {
	if input {
		return TRUE
	}
	return FALSE
}

func isError(obj Object) bool {
	if obj != nil {
		return obj.Type() == ERROR_OBJ
	}
	return false
}

func newError(format string, a ...interface{}) *Error {
	return &Error{Message: fmt.Sprintf(format, a...)}
}

// GetOutput returns the evaluator output
func (e *Evaluator) GetOutput() []string {
	return e.output
}

// GetEnvironment returns the evaluator environment
func (e *Evaluator) GetEnvironment() *Environment {
	return e.env
}

