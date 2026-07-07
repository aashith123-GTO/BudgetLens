feat: complete BudgetLens budget tracker

- Built transaction form with controlled inputs
- Added transaction list and extracted TransactionItem component
- Implemented add/delete transaction functionality
- Generated unique transaction IDs using Date.now()
- Added balance calculation using reduce()
- Implemented dark/light mode toggle
- Added CSS styling for light and dark themes
- Persisted transactions with localStorage using useEffect and lazy useState
- Reset form after successful submission

Fixed:
- Form state update overwriting other fields
- Incorrect array update using object spread
- Form reset state type mismatch
- useEffect declared before useState causing ReferenceError
