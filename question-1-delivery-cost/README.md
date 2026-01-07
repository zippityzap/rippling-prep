# Delivery Cost / Payment Tracking System

## Problem Description

Design an in-memory service to track delivery costs.

You are given delivery drivers and the deliveries they perform. Each delivery has a start time and end time.

## Requirements

Implement the following APIs:

### Base Problem

- `addDriver(driverId, hourlyRate)`
  - Adds a driver with the given ID and hourly rate
  - If driver already exists, update their hourly rate

- `addDelivery(driverId, startTime, endTime)`
  - Records a delivery for a driver
  - `startTime` and `endTime` are integers representing time (e.g., hours or minutes)
  - Calculate cost based on: `(endTime - startTime) * hourlyRate`

- `getTotalCost()`
  - Returns the total cost of all deliveries added so far
  - Returns a number (integer or float)

### Follow-ups

- `payUpToTime(time)`
  - Marks all deliveries up to the given time as paid
  - Partial deliveries: if a delivery spans across the payment time, only the portion up to the payment time is considered paid

- `getCostToBePaid()`
  - Returns the total cost of all unpaid deliveries
  - For partial deliveries, only count the unpaid portion

## Constraints

- Driver IDs and times are integers
- Hourly rates are positive numbers
- `endTime >= startTime` for all deliveries
- Times are non-negative integers
- Multiple drivers can deliver in parallel

## Examples

### Example 1: Basic Usage

```javascript
const system = new DeliverySystem();

system.addDriver('driver1', 20);  // $20/hour
system.addDelivery('driver1', 0, 2);  // 2 hours
system.addDelivery('driver1', 3, 5);  // 2 hours

console.log(system.getTotalCost());  // (2 * 20) + (2 * 20) = 80
```

### Example 2: Multiple Drivers

```javascript
const system = new DeliverySystem();

system.addDriver('driver1', 20);
system.addDriver('driver2', 25);

system.addDelivery('driver1', 0, 1);  // 1 hour * 20 = 20
system.addDelivery('driver2', 0, 2);  // 2 hours * 25 = 50

console.log(system.getTotalCost());  // 20 + 50 = 70
```

### Example 3: Payment Tracking

```javascript
const system = new DeliverySystem();

system.addDriver('driver1', 20);
system.addDelivery('driver1', 0, 5);  // 5 hours * 20 = 100
system.addDelivery('driver1', 6, 10); // 4 hours * 20 = 80

system.payUpToTime(7);  // Pay up to time 7
// First delivery: fully paid (0-5)
// Second delivery: partially paid (6-7 = 1 hour paid, 7-10 = 3 hours unpaid)

console.log(system.getCostToBePaid());  // 3 * 20 = 60
```

## Implementation Notes

- You should implement a class or function that provides these methods
- Handle edge cases like invalid driver IDs, overlapping deliveries, etc.
- Consider time complexity for frequent operations

## Solution Template

Your solution should be in `solution.js` and export a class or function that implements the above methods.

