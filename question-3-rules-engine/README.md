# Rules Engine / Expense Validation System

## Problem Description

You are given a list of expenses and a list of rules. Each expense must be validated against the rules to determine which rules are violated.

## Requirements

Implement the following APIs:

### Base Problem

- `evaluateRules(expense)`
  - Takes an expense object and evaluates it against all rules
  - Returns an array of rule IDs that are violated by this expense
  - If no rules are violated, returns an empty array

### Expense Structure

Each expense has the following fields:
- `expenseId` (integer): Unique identifier for the expense
- `expenseType` (string): Type of expense (e.g., "MEAL", "TRAVEL", "EQUIPMENT")
- `amount` (number): The expense amount
- `sellerType` (string): Type of seller (e.g., "RESTAURANT", "HOTEL", "VENDOR")
- `sellerName` (string): Name of the seller

### Rule Structure

Each rule represents a validation constraint. Rules can be of different types:

1. **Amount Limit Rule**
   - `ruleId`: Unique identifier
   - `type`: "AMOUNT_LIMIT"
   - `maxAmount`: Maximum allowed amount
   - Violated if: `expense.amount > maxAmount`

2. **Seller Type Limit Rule**
   - `ruleId`: Unique identifier
   - `type`: "SELLER_TYPE_LIMIT"
   - `sellerType`: The seller type to check
   - `maxAmount`: Maximum allowed amount for this seller type
   - Violated if: `expense.sellerType === sellerType && expense.amount > maxAmount`

3. **Disallowed Expense Type Rule**
   - `ruleId`: Unique identifier
   - `type`: "DISALLOWED_TYPE"
   - `expenseType`: The expense type that is disallowed
   - Violated if: `expense.expenseType === expenseType`

4. **Combined Rule** (Follow-up)
   - `ruleId`: Unique identifier
   - `type`: "COMBINED"
   - `expenseType`: The expense type to check
   - `sellerType`: The seller type to check
   - `maxAmount`: Maximum allowed amount
   - Violated if: `expense.expenseType === expenseType && expense.sellerType === sellerType && expense.amount > maxAmount`

### Rule Management

- `addRule(rule)`
  - Adds a rule to the system
  - Rule object contains: `ruleId`, `type`, and type-specific fields

- `removeRule(ruleId)`
  - Removes a rule from the system

## Constraints

- Rule IDs are unique integers
- Expense IDs are unique integers
- Amounts are positive numbers
- Multiple rules can apply to the same expense
- Rules should be evaluated efficiently

## Examples

### Example 1: Basic Amount Limit

```javascript
const system = new ExpenseValidationSystem();

system.addRule({
  ruleId: 1,
  type: 'AMOUNT_LIMIT',
  maxAmount: 1000
});

const expense = {
  expenseId: 1,
  expenseType: 'MEAL',
  amount: 1500,
  sellerType: 'RESTAURANT',
  sellerName: 'Fine Dining'
};

const violated = system.evaluateRules(expense);
// Expected: [1] (rule 1 is violated because 1500 > 1000)
```

### Example 2: Seller Type Limit

```javascript
const system = new ExpenseValidationSystem();

system.addRule({
  ruleId: 2,
  type: 'SELLER_TYPE_LIMIT',
  sellerType: 'RESTAURANT',
  maxAmount: 500
});

const expense = {
  expenseId: 2,
  expenseType: 'MEAL',
  amount: 600,
  sellerType: 'RESTAURANT',
  sellerName: 'Cafe'
};

const violated = system.evaluateRules(expense);
// Expected: [2] (rule 2 is violated)
```

### Example 3: Disallowed Type

```javascript
const system = new ExpenseValidationSystem();

system.addRule({
  ruleId: 3,
  type: 'DISALLOWED_TYPE',
  expenseType: 'ENTERTAINMENT'
});

const expense = {
  expenseId: 3,
  expenseType: 'ENTERTAINMENT',
  amount: 100,
  sellerType: 'VENUE',
  sellerName: 'Concert Hall'
};

const violated = system.evaluateRules(expense);
// Expected: [3] (rule 3 is violated)
```

### Example 4: Multiple Rules

```javascript
const system = new ExpenseValidationSystem();

system.addRule({
  ruleId: 1,
  type: 'AMOUNT_LIMIT',
  maxAmount: 1000
});

system.addRule({
  ruleId: 2,
  type: 'SELLER_TYPE_LIMIT',
  sellerType: 'RESTAURANT',
  maxAmount: 500
});

const expense = {
  expenseId: 4,
  expenseType: 'MEAL',
  amount: 1500,
  sellerType: 'RESTAURANT',
  sellerName: 'Fine Dining'
};

const violated = system.evaluateRules(expense);
// Expected: [1, 2] (both rules violated)
```

## Implementation Notes

- Design for extensibility (new rule types may be added)
- Optimize for frequent rule evaluations
- Handle edge cases: no rules, invalid expenses, etc.
- Consider using a strategy pattern or similar for different rule types

## Solution Template

Your solution should be in `solution.js` and export a class that implements the above methods.

