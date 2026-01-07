const KeyValueStore = require('./solution')

// Test runner
function runTests() {
  let passed = 0
  let failed = 0

  function test(name, fn) {
    try {
      fn()
      console.log(`✓ ${name}`)
      passed++
    } catch (error) {
      console.error(`✗ ${name}`)
      console.error(`  Error: ${error.message}`)
      failed++
    }
  }

  function assertEqual(actual, expected, message) {
    if (actual !== expected) {
      throw new Error(`${message || 'Assertion failed'}: expected ${expected}, got ${actual}`)
    }
  }

  console.log('Running tests for Transactional Key-Value Store\n')

  // Test 1: Basic set and get
  test('test 1: Basic set and get', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    assertEqual(store.get('a'), '1')
  })

  // Test 2: Update existing key
  test('test 2: Update existing key', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.set('a', '2')
    assertEqual(store.get('a'), '2')
  })

  // Test 3: Get non-existent key
  test('test 3: Get non-existent key', () => {
    const store = new KeyValueStore()
    assertEqual(store.get('a'), null)
  })

  // Test 4: Delete key
  test('test 4: Delete key', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.delete('a')
    assertEqual(store.get('a'), null)
  })

  // Test 5: Delete non-existent key
  test('test 5: Delete non-existent key', () => {
    const store = new KeyValueStore()
    store.delete('a')
    assertEqual(store.get('a'), null)
  })

  // Test 6: Simple transaction - rollback
  test('test 6: Simple transaction - rollback', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin()
    store.set('a', '2')
    assertEqual(store.get('a'), '2')
    store.rollback()
    assertEqual(store.get('a'), '1')
  })

  // Test 7: Simple transaction - commit
  test('test 7: Simple transaction - commit', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin()
    store.set('a', '2')
    store.commit()
    assertEqual(store.get('a'), '2')
  })

  // Test 8: Transaction - add new key
  test('test 8: Transaction - add new key', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin()
    store.set('b', '2')
    assertEqual(store.get('b'), '2')
    store.rollback()
    assertEqual(store.get('b'), null)
  })

  // Test 9: Transaction - delete key
  test('test 9: Transaction - delete key', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin()
    store.delete('a')
    assertEqual(store.get('a'), null)
    store.rollback()
    assertEqual(store.get('a'), '1')
  })

  // Test 10: Transaction - delete and set same key
  test('test 10: Transaction - delete and set same key', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin()
    store.delete('a')
    store.set('a', '2')
    assertEqual(store.get('a'), '2')
    store.rollback()
    assertEqual(store.get('a'), '1')
  })

  // Test 11: Nested transactions - inner rollback
  test('test 11: Nested transactions - inner rollback', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin() // Transaction 1
    store.set('a', '2')
    store.begin() // Transaction 2
    store.set('a', '3')
    assertEqual(store.get('a'), '3')
    store.rollback() // Rollback Transaction 2
    assertEqual(store.get('a'), '2')
    store.commit() // Commit Transaction 1
    assertEqual(store.get('a'), '2')
  })

  // Test 12: Nested transactions - inner commit
  test('test 12: Nested transactions - inner commit', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin() // Transaction 1
    store.set('a', '2')
    store.begin() // Transaction 2
    store.set('a', '3')
    store.commit() // Commit Transaction 2 to Transaction 1
    assertEqual(store.get('a'), '3')
    store.rollback() // Rollback Transaction 1
    assertEqual(store.get('a'), '1')
  })

  // Test 13: Nested transactions - both commit
  test('test 13: Nested transactions - both commit', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin() // Transaction 1
    store.set('a', '2')
    store.begin() // Transaction 2
    store.set('a', '3')
    store.commit() // Commit Transaction 2
    store.commit() // Commit Transaction 1
    assertEqual(store.get('a'), '3')
  })

  // Test 14: Nested transactions - multiple levels
  test('test 14: Nested transactions - multiple levels', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin() // Level 1
    store.set('a', '2')
    store.begin() // Level 2
    store.set('a', '3')
    store.begin() // Level 3
    store.set('a', '4')
    assertEqual(store.get('a'), '4')
    store.rollback() // Rollback Level 3
    assertEqual(store.get('a'), '3')
    store.commit() // Commit Level 2
    assertEqual(store.get('a'), '3')
    store.rollback() // Rollback Level 1
    assertEqual(store.get('a'), '1')
  })

  // Test 15: Transaction - set multiple keys
  test('test 15: Transaction - set multiple keys', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.set('b', '2')
    store.begin()
    store.set('a', '10')
    store.set('b', '20')
    store.set('c', '30')
    assertEqual(store.get('a'), '10')
    assertEqual(store.get('b'), '20')
    assertEqual(store.get('c'), '30')
    store.rollback()
    assertEqual(store.get('a'), '1')
    assertEqual(store.get('b'), '2')
    assertEqual(store.get('c'), null)
  })

  // Test 16: Transaction - visibility of parent changes
  test('test 16: Transaction - visibility of parent changes', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin() // Transaction 1
    store.set('a', '2')
    store.begin() // Transaction 2
    // Should see Transaction 1's change
    assertEqual(store.get('a'), '2')
    store.set('a', '3')
    assertEqual(store.get('a'), '3')
    store.commit() // Commit Transaction 2
    assertEqual(store.get('a'), '3')
    store.commit() // Commit Transaction 1
    assertEqual(store.get('a'), '3')
  })

  // Test 17: Transaction - delete in nested transaction
  test('test 17: Transaction - delete in nested transaction', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.begin() // Transaction 1
    store.set('a', '2')
    store.begin() // Transaction 2
    store.delete('a')
    assertEqual(store.get('a'), null)
    store.rollback() // Rollback Transaction 2
    assertEqual(store.get('a'), '2')
    store.commit() // Commit Transaction 1
    assertEqual(store.get('a'), '2')
  })

  // Test 18: No transaction operations
  test('test 18: No transaction - operations work normally', () => {
    const store = new KeyValueStore()
    store.set('a', '1')
    store.set('b', '2')
    store.delete('a')
    assertEqual(store.get('a'), null)
    assertEqual(store.get('b'), '2')
  })

  console.log(`\nTests completed: ${passed} passed, ${failed} failed`)
  return failed === 0
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests()
}

module.exports = { runTests }
