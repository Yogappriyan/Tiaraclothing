# Security Specification - Tiara Collections

## Data Invariants
1. An order must have a unique ID starting with 'TC-'.
2. An order must have items, a customer with name/phone/address, and a total amount.
3. Once an order is created, its `amount` and `customer` details should be immutable by customers.
4. Only Admin can update the `status`, `paymentStatus`, and `tracking` fields.

## The "Dirty Dozen" Payloads (Test Cases)
1. **P1: Unauthorized Create** - Attempting to create an order with a missing required field (e.g., no customer name).
2. **P2: Fake ID** - Attempting to create an order with an ID that doesn't match the regex `^TC-\d{8}-\d{4}$`.
3. **P3: Price Manipulation** - Attempting to update an existing order's price.
4. **P4: Identity Spoofing** - Attempting to update an order's customer details after creation.
5. **P5: Status Hijack** - A guest user attempting to change order status to 'Delivered'.
6. **P6: Payment Status Hijack** - A guest user attempting to change payment status to 'Confirmed'.
7. **P7: Tracking Poisoning** - A guest user attempting to set a fake tracking ID.
8. **P8: Massive Payload** - Attempting to inject 1MB of text into an address field.
9. **P9: Unauthorized List** - A guest user attempting to list all orders (scraping).
10. **P10: Unauthorized Delete** - A guest user attempting to delete an order.
11. **P11: Invalid Types** - Creating an order where `amount` is a number instead of a string.
12. **P12: Orphaned Items** - Creating an order with empty items list.

## Test Runner
A test suite would normally go into `firestore.rules.test.ts`. Since we are in a limited environment, we will focus on the rules implementation that blocks these.
