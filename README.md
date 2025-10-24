#  Project Submission — BhavaniLang Interpreter

## Overview
This project implements the **BhavaniLang Interpreter**, a lightweight, custom programming language built using a **Go backend** and **React frontend**.  
It supports parsing, evaluating, and visualizing simple code with real-time output.

---

##  Requirements
Before running, ensure you have:
- **Go** ≥ 1.19  
- **Node.js** ≥ 16  
- **npm** ≥ 8  
- **Git** (for version control)

---

##  Setup & Run Instructions

### 1️⃣ Clone the Repository
```bash
git clone <your-github-repo-link>
cd minilang
```

### 2️⃣ Backend Setup
```bash
cd backend
go mod tidy
go run main.go
```
👉 The backend runs on **http://localhost:8080**

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
👉 The frontend runs on **http://localhost:5173**

---

##  Example Code
Example BhavaniLang program:
```js
let x = 10;
let y = x * 2;
print(y);
```
**Output:**
```
20
```

---

##  Testing
```bash
cd backend
go test ./tests -v
```

---

##  Troubleshooting
- If the backend port is busy → change the port in `main.go`
- If CORS errors occur → check allowed origins in backend
- If frontend fails → delete `node_modules` and run `npm install`

---

##  Submission
- Push all code to **BhavaniLang-Interpreter-with-go-language**
- Include this README file  
- Share your **https://github.com/Bhavani63054/BhavaniLang-Interpreter-with-go-language** before the submission deadline
