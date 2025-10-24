package parser

import (
	"fmt"
	"strings"
)

// Node represents any node in the AST
type Node interface {
	String() string
}

// Statement represents statement nodes
type Statement interface {
	Node
	StatementNode()
}

// Expression represents expression nodes
type Expression interface {
	Node
	ExpressionNode()
}

// Program represents the root of every AST
type Program struct {
	Statements []Statement `json:"statements"`
}

func (p *Program) String() string {
	var out strings.Builder
	for _, s := range p.Statements {
		out.WriteString(s.String())
	}
	return out.String()
}

// LetStatement represents let statements
type LetStatement struct {
	Name       *Identifier `json:"-"`
	Value      Expression  `json:"value"`
	Identifier string      `json:"identifier"`
}

func (ls *LetStatement) StatementNode() {}
func (ls *LetStatement) String() string {
	return fmt.Sprintf("let %s = %s;", ls.Name.String(), ls.Value.String())
}

// PrintStatement represents print statements
type PrintStatement struct {
	Expression Expression `json:"expression"`
}

func (ps *PrintStatement) StatementNode() {}
func (ps *PrintStatement) String() string {
	return fmt.Sprintf("print(%s);", ps.Expression.String())
}

// ExpressionStatement represents expression statements
type ExpressionStatement struct {
	Expression Expression `json:"expression"`
}

func (es *ExpressionStatement) StatementNode() {}
func (es *ExpressionStatement) String() string {
	return es.Expression.String()
}

// Identifier represents identifiers
type Identifier struct {
	Value string `json:"value"`
}

func (i *Identifier) ExpressionNode() {}
func (i *Identifier) String() string { return i.Value }

// IntegerLiteral represents integer literals
type IntegerLiteral struct {
	Value int64 `json:"value"`
}

func (il *IntegerLiteral) ExpressionNode() {}
func (il *IntegerLiteral) String() string { return fmt.Sprintf("%d", il.Value) }

// InfixExpression represents infix expressions
type InfixExpression struct {
	Left     Expression `json:"left"`
	Operator string     `json:"operator"`
	Right    Expression `json:"right"`
}

func (ie *InfixExpression) ExpressionNode() {}
func (ie *InfixExpression) String() string {
	return fmt.Sprintf("(%s %s %s)", ie.Left.String(), ie.Operator, ie.Right.String())
}

// BooleanLiteral represents boolean literals
type BooleanLiteral struct {
	Value bool `json:"value"`
}

func (bl *BooleanLiteral) ExpressionNode() {}
func (bl *BooleanLiteral) String() string { return fmt.Sprintf("%t", bl.Value) }