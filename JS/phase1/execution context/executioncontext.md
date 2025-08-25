# Execution Context & Call Stack

## Table of Contents
- [What is Execution Context?](#what-is-execution-context)
- [Types of Execution Context](#types-of-execution-context)
  - [Global Execution Context](#global-execution-context)
  - [Function Execution Context](#function-execution-context)
- [Execution Context Lifecycle](#execution-context-lifecycle)
  - [Creation Phase](#creation-phase)
  - [Execution Phase](#execution-phase)
- [Call Stack](#call-stack)
- [Example: Call Stack with Function Calls](#example-call-stack-with-function-calls)
- [Recursive Functions & Call Stack](#recursive-functions--call-stack)
- [Example: Factorial Function Call Stack](#example-factorial-function-call-stack)
- [Summary & Key Points](#summary--key-points)
- [Interview Tips](#interview-tips)

---

## What is Execution Context?

- **Execution Context (EC)**: The environment where JavaScript code is executed.
- Contains variable environment, scope chain, and `this` keyword.
- Every running JS code runs inside some execution context.

## Types of Execution Context

### Global Execution Context

- Created when JS engine starts executing code.
- Contains global variables and functions.
- Only one global context per program.

### Function Execution Context

- Created whenever a function is called.
- Each function call creates a new execution context.
- Contains function’s local variables, arguments, and inner functions.

## Execution Context Lifecycle

### Creation Phase

- Memory allocation for variables and functions.
- Variables declared with `var` initialized with `undefined`.
- `let` and `const` remain uninitialized (Temporal Dead Zone).

### Execution Phase

- Code executes line by line.
- Variables get assigned values.
- Functions are called and executed.

## Call Stack

- JavaScript is single-threaded; executes one task at a time.
- Call Stack is a LIFO data structure managing execution contexts.
- New execution context is **pushed** on top when function is called.
- Execution context is **popped** from stack when function returns.

## Example: Call Stack with Function Calls

```js
function first() {
  console.log('Inside first');
  second();
  console.log('Back to first');
}

function second() {
  console.log('Inside second');
}

first();
Call Stack Flow:

Global Execution Context created.

first() execution context pushed.

Inside first → console.log executed.

second() execution context pushed.

Inside second → console.log executed.

second() returns → context popped.

Back to first → remaining code executed.

first() returns → context popped.

Program ends → global context popped.

Recursive Functions & Call Stack
Recursive functions call themselves repeatedly.

Each call creates a new execution context on stack.

Base case stops recursion; stack starts popping.

Example: Factorial Function Call Stack
js
Copy
Edit
function factorial(n) {
  if (n === 0) return 1;
  return n * factorial(n - 1);
}

console.log(factorial(3));
Step	Call Stack (top)	Action
1	Global Execution Context	Program start
2	factorial(3)	Called from global
3	factorial(2)	Called inside factorial(3)
4	factorial(1)	Called inside factorial(2)
5	factorial(0)	Called inside factorial(1) (base case)
6	factorial(0) returns 1	Context popped
7	factorial(1) returns 1*1=1	Context popped
8	factorial(2) returns 2*1=2	Context popped
9	factorial(3) returns 3*2=6	Context popped
10	Global prints 6	

Summary & Key Points
Execution Context is the environment for running JS code.

Call Stack manages these contexts in LIFO order.

Recursive calls add multiple contexts on stack.

Base case unwinds the stack.

JS is single-threaded; call stack ensures synchronous order.

Interview Tips
Explain execution context lifecycle (creation & execution).

Demonstrate call stack with recursive function example.

Use diagrams or tables for clarity.

Mention single-threaded nature of JS.

Created by Amit Kumar
Date: 2025-08-10