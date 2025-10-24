package parser

// TokenType represents the type of token
type TokenType string

// Token types
const (
	ILLEGAL   TokenType = "ILLEGAL"
	EOF       TokenType = "EOF"
	IDENT     TokenType = "IDENT"
	INT       TokenType = "INT"
	ASSIGN    TokenType = "="
	PLUS      TokenType = "+"
	MINUS     TokenType = "-"
	ASTERISK  TokenType = "*"
	SLASH     TokenType = "/"
	LT        TokenType = "<"
	GT        TokenType = ">"
	EQ        TokenType = "=="
	NOT_EQ    TokenType = "!="
	COMMA     TokenType = ","
	SEMICOLON TokenType = ";"
	LPAREN    TokenType = "("
	RPAREN    TokenType = ")"
	LBRACE    TokenType = "{"
	RBRACE    TokenType = "}"
	LET       TokenType = "LET"
	PRINT     TokenType = "PRINT"
	IF        TokenType = "IF"
	TRUE      TokenType = "TRUE"
	FALSE     TokenType = "FALSE"
)

// Token represents a token
type Token struct {
	Type    TokenType `json:"type"`
	Literal string    `json:"literal"`
}