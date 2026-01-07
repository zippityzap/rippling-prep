# Rippling Interview Preparation - Backend DSA / Machine-Coding Problems

This repository contains mock test environments for potential Rippling interview questions.

## Structure

Each question has its own directory with:
- `README.md` - Problem description, examples, and constraints
- `solution.js` - Your implementation file (template provided)
- `test.js` - Test cases to validate your solution
- `sample-data.json` - Sample data (if applicable)

## Questions

### 1. Delivery Cost / Payment Tracking System
**Directory:** `question-1-delivery-cost/`

Track delivery costs for drivers with payment settlement support.

**Key Features:**
- Add drivers with hourly rates
- Track deliveries with start/end times
- Calculate total costs
- Support payment tracking with partial delivery handling

**Run tests:**
```bash
cd question-1-delivery-cost
node test.js
```

---

### 2. Music Player / Analytics System
**Directory:** `question-2-music-player/`

Design a music analytics system that tracks song plays and provides analytics.

**Key Features:**
- Add songs and track plays
- Analytics based on unique users per song
- Get last K songs played by a user

**Run tests:**
```bash
cd question-2-music-player
node test.js
```

---

### 3. Rules Engine / Expense Validation System
**Directory:** `question-3-rules-engine/`

Validate expenses against a set of rules.

**Key Features:**
- Multiple rule types (amount limits, seller type limits, disallowed types, combined rules)
- Evaluate expenses against all rules
- Add/remove rules dynamically

**Run tests:**
```bash
cd question-3-rules-engine
node test.js
```

---

### 4. Transactional Key-Value Store
**Directory:** `question-4-key-value-store/`

In-memory key-value store with transaction support.

**Key Features:**
- Basic CRUD operations
- Transaction support (begin, commit, rollback)
- Nested transactions

**Run tests:**
```bash
cd question-4-key-value-store
node test.js
```

## Getting Started

1. Navigate to any question directory
2. Read the `README.md` for problem details
3. Implement your solution in `solution.js`
4. Run `node test.js` to validate your solution

## Tips

- Start with the base problem, then tackle follow-ups
- Consider edge cases and time complexity
- Test your solution thoroughly before moving on
- Each problem builds complexity, so solve incrementally

Good luck with your interview preparation!

