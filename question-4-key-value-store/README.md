# Transactional Key-Value Store

## Problem Description

Design an in-memory key-value store with transaction support. Keys and values are strings.

## Requirements

Implement the following APIs:

### Base Problem

- `set(key, value)`
  - Sets the value for a key
  - If key already exists, updates its value

- `get(key)`
  - Returns the value for a key
  - Returns `null` or `undefined` if key doesn't exist

- `delete(key)`
  - Deletes a key from the store
  - If key doesn't exist, does nothing

### Follow-ups: Transaction Support

- `begin()`
  - Starts a new transaction
  - Changes made after `begin()` are not visible to other operations until `commit()`
  - Supports nested transactions

- `commit()`
  - Commits the current transaction
  - Applies all changes from the current transaction to the parent transaction (or global state if top-level)
  - If no transaction is active, does nothing or throws error

- `rollback()`
  - Rolls back the current transaction
  - Discards all changes made within the current transaction
  - Returns to the state before `begin()` was called
  - If no transaction is active, does nothing or throws error

## Transaction Behavior

- **Nested Transactions**: When a transaction is started within another transaction, changes are isolated to each level
- **Commit**: Commits apply changes to the parent transaction level
- **Rollback**: Rolls back only the current transaction level
- **Visibility**: Within a transaction, you see your own changes plus committed changes from parent transactions
- **Deletes**: Deletes within a transaction should be handled correctly (deleting a key that was set in the same transaction, etc.)

## Constraints

- Keys and values are strings
- Keys are non-empty strings
- Transaction operations should be efficient
- Handle edge cases: commit/rollback without begin, nested transactions, etc.

## Examples

### Example 1: Basic Operations

```javascript
const store = new KeyValueStore();

store.set('a', '1');
store.set('b', '2');
console.log(store.get('a'));  // '1'
console.log(store.get('b'));  // '2'

store.delete('a');
console.log(store.get('a'));  // null or undefined
```

### Example 2: Simple Transaction

```javascript
const store = new KeyValueStore();

store.set('a', '1');
store.begin();
store.set('a', '2');
console.log(store.get('a'));  // '2' (sees transaction changes)
store.rollback();
console.log(store.get('a'));  // '1' (back to original)
```

### Example 3: Commit Transaction

```javascript
const store = new KeyValueStore();

store.set('a', '1');
store.begin();
store.set('a', '2');
store.set('b', '3');
store.commit();
console.log(store.get('a'));  // '2'
console.log(store.get('b'));  // '3'
```

### Example 4: Nested Transactions

```javascript
const store = new KeyValueStore();

store.set('a', '1');
store.begin();  // Transaction 1
store.set('a', '2');
store.begin();  // Transaction 2 (nested)
store.set('a', '3');
console.log(store.get('a'));  // '3'
store.rollback();  // Rollback Transaction 2
console.log(store.get('a'));  // '2' (back to Transaction 1 state)
store.commit();  // Commit Transaction 1
console.log(store.get('a'));  // '2' (committed to global)
```

### Example 5: Delete in Transaction

```javascript
const store = new KeyValueStore();

store.set('a', '1');
store.begin();
store.delete('a');
console.log(store.get('a'));  // null or undefined
store.rollback();
console.log(store.get('a'));  // '1' (delete was rolled back)
```

### Example 6: Delete and Set in Same Transaction

```javascript
const store = new KeyValueStore();

store.set('a', '1');
store.begin();
store.delete('a');
store.set('a', '2');
console.log(store.get('a'));  // '2'
store.rollback();
console.log(store.get('a'));  // '1'
```

## Implementation Notes

- Use a stack to track nested transactions
- Each transaction level should maintain its own changes
- On commit, merge changes to parent level
- On rollback, discard current level changes
- Consider using a map/snapshot approach or a change log approach

## Solution Template

Your solution should be in `solution.js` and export a class that implements the above methods.

