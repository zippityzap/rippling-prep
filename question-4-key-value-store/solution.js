// TODO: Implement the Transactional Key-Value Store

class KeyValueStore {
  constructor() {
    // Initialize your data structures here
  }

  set(key, value) {
    // TODO: Implement this method
  }

  get(key) {
    // TODO: Implement this method
    // Should return the value or null if key doesn't exist
    return null;
  }

  delete(key) {
    // TODO: Implement this method
  }

  begin() {
    // TODO: Implement this method
    // Start a new transaction
  }

  commit() {
    // TODO: Implement this method
    // Commit the current transaction
  }

  rollback() {
    // TODO: Implement this method
    // Rollback the current transaction
  }
}

module.exports = KeyValueStore;
