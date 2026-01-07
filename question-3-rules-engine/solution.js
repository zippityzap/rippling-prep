// TODO: Implement the Rules Engine / Expense Validation System

class ExpenseValidationSystem {
  constructor() {
    // Initialize your data structures here
  }

  addRule(rule) {
    // TODO: Implement this method
    // rule: { ruleId, type, ...typeSpecificFields }
  }

  removeRule(ruleId) {
    // TODO: Implement this method
  }

  evaluateRules(expense) {
    // TODO: Implement this method
    // expense: { expenseId, expenseType, amount, sellerType, sellerName }
    // Returns: array of ruleIds that are violated
    return [];
  }
}

module.exports = ExpenseValidationSystem;

