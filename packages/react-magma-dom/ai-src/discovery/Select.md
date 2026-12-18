# Select

**Category:** Forms
**Order:** 140

**Purpose:** Choose one or many (`isMulti`) values from a list

## Search terms

- dropdown list
- picker
- single select
- multi select

## Use instead

- typing to filter or create → Combobox
- browser-native list → NativeSelect
- action menu → Dropdown

## Guidance

Use `Select` to choose from known items. Set `isMulti` for multiple selection. Use Combobox when the user needs to type to filter or create an option.

## Example

```tsx
import * as React from 'react';

import { Select } from 'react-magma-dom';

<Select labelText="Color" items={['Red', 'Blue']} />;
```
