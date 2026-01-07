const ExpenseValidationSystem = require('./solution');

// Test runner
function runTests() {
  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`✓ ${name}`);
      passed++;
    } catch (error) {
      console.error(`✗ ${name}`);
      console.error(`  Error: ${error.message}`);
      failed++;
    }
  }

  function assertEqual(actual, expected, message) {
    const actualStr = JSON.stringify(actual.sort());
    const expectedStr = JSON.stringify(expected.sort());
    if (actualStr !== expectedStr) {
      throw new Error(`${message || 'Assertion failed'}: expected ${expectedStr}, got ${actualStr}`);
    }
  }

  console.log('Running tests for Rules Engine / Expense Validation System\n');

  // Test 1: Basic amount limit rule
  test('Amount limit rule - violated', () => {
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
    assertEqual(violated, [1]);
  });

  // Test 2: Amount limit rule - not violated
  test('Amount limit rule - not violated', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 1,
      type: 'AMOUNT_LIMIT',
      maxAmount: 1000
    });

    const expense = {
      expenseId: 2,
      expenseType: 'MEAL',
      amount: 500,
      sellerType: 'RESTAURANT',
      sellerName: 'Cafe'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 3: Seller type limit rule - violated
  test('Seller type limit rule - violated', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 2,
      type: 'SELLER_TYPE_LIMIT',
      sellerType: 'RESTAURANT',
      maxAmount: 500
    });

    const expense = {
      expenseId: 3,
      expenseType: 'MEAL',
      amount: 600,
      sellerType: 'RESTAURANT',
      sellerName: 'Cafe'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, [2]);
  });

  // Test 4: Seller type limit rule - different seller type
  test('Seller type limit rule - different seller type', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 2,
      type: 'SELLER_TYPE_LIMIT',
      sellerType: 'RESTAURANT',
      maxAmount: 500
    });

    const expense = {
      expenseId: 4,
      expenseType: 'MEAL',
      amount: 600,
      sellerType: 'HOTEL',
      sellerName: 'Hotel Restaurant'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 5: Disallowed type rule - violated
  test('Disallowed type rule - violated', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 3,
      type: 'DISALLOWED_TYPE',
      expenseType: 'ENTERTAINMENT'
    });

    const expense = {
      expenseId: 5,
      expenseType: 'ENTERTAINMENT',
      amount: 100,
      sellerType: 'VENUE',
      sellerName: 'Concert Hall'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, [3]);
  });

  // Test 6: Disallowed type rule - different type
  test('Disallowed type rule - different type', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 3,
      type: 'DISALLOWED_TYPE',
      expenseType: 'ENTERTAINMENT'
    });

    const expense = {
      expenseId: 6,
      expenseType: 'MEAL',
      amount: 100,
      sellerType: 'RESTAURANT',
      sellerName: 'Cafe'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 7: Multiple rules - all violated
  test('Multiple rules - all violated', () => {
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
      expenseId: 7,
      expenseType: 'MEAL',
      amount: 1500,
      sellerType: 'RESTAURANT',
      sellerName: 'Fine Dining'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, [1, 2]);
  });

  // Test 8: Multiple rules - some violated
  test('Multiple rules - some violated', () => {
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
      expenseId: 8,
      expenseType: 'MEAL',
      amount: 400,
      sellerType: 'RESTAURANT',
      sellerName: 'Cafe'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 9: Combined rule - violated
  test('Combined rule - violated', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 4,
      type: 'COMBINED',
      expenseType: 'TRAVEL',
      sellerType: 'HOTEL',
      maxAmount: 2000
    });

    const expense = {
      expenseId: 9,
      expenseType: 'TRAVEL',
      amount: 2500,
      sellerType: 'HOTEL',
      sellerName: 'Luxury Hotel'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, [4]);
  });

  // Test 10: Combined rule - not violated (different expense type)
  test('Combined rule - different expense type', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 4,
      type: 'COMBINED',
      expenseType: 'TRAVEL',
      sellerType: 'HOTEL',
      maxAmount: 2000
    });

    const expense = {
      expenseId: 10,
      expenseType: 'MEAL',
      amount: 2500,
      sellerType: 'HOTEL',
      sellerName: 'Hotel Restaurant'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 11: Combined rule - not violated (different seller type)
  test('Combined rule - different seller type', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 4,
      type: 'COMBINED',
      expenseType: 'TRAVEL',
      sellerType: 'HOTEL',
      maxAmount: 2000
    });

    const expense = {
      expenseId: 11,
      expenseType: 'TRAVEL',
      amount: 2500,
      sellerType: 'AIRLINE',
      sellerName: 'Airline Company'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 12: Remove rule
  test('Remove rule', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 1,
      type: 'AMOUNT_LIMIT',
      maxAmount: 1000
    });

    const expense = {
      expenseId: 12,
      expenseType: 'MEAL',
      amount: 1500,
      sellerType: 'RESTAURANT',
      sellerName: 'Fine Dining'
    };

    let violated = system.evaluateRules(expense);
    assertEqual(violated, [1]);

    system.removeRule(1);
    violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 13: No rules
  test('No rules', () => {
    const system = new ExpenseValidationSystem();

    const expense = {
      expenseId: 13,
      expenseType: 'MEAL',
      amount: 1500,
      sellerType: 'RESTAURANT',
      sellerName: 'Fine Dining'
    };

    const violated = system.evaluateRules(expense);
    assertEqual(violated, []);
  });

  // Test 14: Multiple rules of same type
  test('Multiple rules of same type', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 1,
      type: 'AMOUNT_LIMIT',
      maxAmount: 1000
    });
    system.addRule({
      ruleId: 2,
      type: 'AMOUNT_LIMIT',
      maxAmount: 2000
    });

    const expense = {
      expenseId: 14,
      expenseType: 'MEAL',
      amount: 1500,
      sellerType: 'RESTAURANT',
      sellerName: 'Fine Dining'
    };

    const violated = system.evaluateRules(expense);
    // Violates rule 1 (1500 > 1000), but not rule 2 (1500 <= 2000)
    assertEqual(violated, [1]);
  });

  // Test 15: Edge case - exact limit
  test('Edge case - exact limit', () => {
    const system = new ExpenseValidationSystem();
    system.addRule({
      ruleId: 1,
      type: 'AMOUNT_LIMIT',
      maxAmount: 1000
    });

    const expense = {
      expenseId: 15,
      expenseType: 'MEAL',
      amount: 1000,
      sellerType: 'RESTAURANT',
      sellerName: 'Cafe'
    };

    const violated = system.evaluateRules(expense);
    // Assuming > is used, not >=
    assertEqual(violated, []);
  });

  console.log(`\nTests completed: ${passed} passed, ${failed} failed`);
  return failed === 0;
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { runTests };

