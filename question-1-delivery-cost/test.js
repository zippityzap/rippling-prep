const DeliverySystem = require('./solution');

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
    if (actual !== expected) {
      throw new Error(`${message || 'Assertion failed'}: expected ${expected}, got ${actual}`);
    }
  }

  function assertApproxEqual(actual, expected, tolerance = 0.001, message) {
    if (Math.abs(actual - expected) > tolerance) {
      throw new Error(`${message || 'Assertion failed'}: expected ${expected}, got ${actual} (tolerance: ${tolerance})`);
    }
  }

  console.log('Running tests for Delivery Cost / Payment Tracking System\n');

  // Test 1: Basic single driver, single delivery
  test('Basic single delivery', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 2);
    assertEqual(system.getTotalCost(), 40);
  });

  // Test 2: Multiple deliveries for same driver
  test('Multiple deliveries same driver', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 2);
    system.addDelivery('driver1', 3, 5);
    assertEqual(system.getTotalCost(), 80);
  });

  // Test 3: Multiple drivers
  test('Multiple drivers', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDriver('driver2', 25);
    system.addDelivery('driver1', 0, 1);
    system.addDelivery('driver2', 0, 2);
    assertEqual(system.getTotalCost(), 70);
  });

  // Test 4: Update driver rate
  test('Update driver hourly rate', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 1);
    system.addDriver('driver1', 30);  // Update rate
    system.addDelivery('driver1', 2, 3);
    assertEqual(system.getTotalCost(), 50);  // 20 + 30
  });

  // Test 5: Payment tracking - full payment
  test('Payment tracking - full payment', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 5);
    system.payUpToTime(10);
    assertEqual(system.getCostToBePaid(), 0);
  });

  // Test 6: Payment tracking - partial payment
  test('Payment tracking - partial payment', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 10);
    system.payUpToTime(5);
    assertEqual(system.getCostToBePaid(), 100);  // 5 hours unpaid * 20
  });

  // Test 7: Payment tracking - multiple deliveries
  test('Payment tracking - multiple deliveries', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 5);
    system.addDelivery('driver1', 6, 10);
    system.payUpToTime(7);
    // First delivery: fully paid (0-5)
    // Second delivery: 1 hour paid (6-7), 3 hours unpaid (7-10)
    assertEqual(system.getCostToBePaid(), 60);  // 3 * 20
  });

  // Test 8: Payment tracking - delivery spanning payment time
  test('Payment tracking - delivery spanning payment time', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 2, 8);
    system.payUpToTime(5);
    // Delivery from 2-8, paid up to 5, so 3 hours unpaid (5-8)
    assertEqual(system.getCostToBePaid(), 60);  // 3 * 20
  });

  // Test 9: Multiple drivers with payments
  test('Payment tracking - multiple drivers', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDriver('driver2', 25);
    system.addDelivery('driver1', 0, 5);
    system.addDelivery('driver2', 0, 4);
    system.payUpToTime(3);
    // driver1: 2 hours unpaid (3-5) = 40
    // driver2: 1 hour unpaid (3-4) = 25
    assertEqual(system.getCostToBePaid(), 65);
  });

  // Test 10: No deliveries
  test('No deliveries', () => {
    const system = new DeliverySystem();
    assertEqual(system.getTotalCost(), 0);
    assertEqual(system.getCostToBePaid(), 0);
  });

  // Test 11: Payment before any deliveries
  test('Payment before deliveries', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.payUpToTime(10);
    system.addDelivery('driver1', 5, 10);
    // Delivery added after payment, so fully unpaid
    assertEqual(system.getCostToBePaid(), 100);
  });

  // Test 12: Zero duration delivery
  test('Zero duration delivery', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 5, 5);
    assertEqual(system.getTotalCost(), 0);
  });

  // Test 13: Fractional hours (if time is in minutes)
  test('Fractional time calculations', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 1);
    system.addDelivery('driver1', 1, 2);
    // Assuming time is in hours, but if in minutes: 60 minutes = 1 hour
    assertEqual(system.getTotalCost(), 40);
  });

  // Test 14: Multiple payments
  test('Multiple payment calls', () => {
    const system = new DeliverySystem();
    system.addDriver('driver1', 20);
    system.addDelivery('driver1', 0, 10);
    system.payUpToTime(3);
    system.payUpToTime(7);  // Should extend payment
    // Paid up to 7, unpaid: 3 hours (7-10)
    assertEqual(system.getCostToBePaid(), 60);
  });

  console.log(`\nTests completed: ${passed} passed, ${failed} failed`);
  return failed === 0;
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests();
}

module.exports = { runTests };

