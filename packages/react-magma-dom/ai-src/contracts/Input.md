# Input

**Category:** Forms
**Order:** 90

**Purpose:** Text field with label, helper and error message

## Search terms

- text field
- textbox
- email field
- number field
- form field

## Guidance

Provide `labelText`; Input handles the label association. Use `errorMessage` and `helperMessage` instead of rebuilding its field feedback. For password, date, or search fields, use the dedicated component rather than configuring Input's low-level composition props such as `isPasswordInput` or `onDateChange`.

## Example

```tsx
import * as React from 'react';

import { Input, InputType } from 'react-magma-dom';

<Input labelText="Email" type={InputType.email} />;
```
