# Button

**Category:** Actions
**Order:** 10

**Purpose:** Performs an action or submits a form

## Search terms

- button
- cta
- submit
- primary action

## Use instead

- navigation → Hyperlink
- icon only → IconButton
- on/off setting → Toggle

## Guidance

Use Button for an action. Use Hyperlink for navigation and Toggle for an on/off setting. In a form, set `type={ButtonType.submit}` for the submit action.

## Example

```tsx
import * as React from 'react';

import { Button, ButtonType } from 'react-magma-dom';

<Button type={ButtonType.submit}>Save</Button>;
```
