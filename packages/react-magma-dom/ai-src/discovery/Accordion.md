# Accordion

**Category:** Layout
**Order:** 580

**Purpose:** Stacked collapsible sections

## Search terms

- accordion
- collapse
- expandable section
- faq

## Guidance

Compose `Accordion` with `AccordionItem`, `AccordionButton`, and `AccordionPanel`. Choose the controlled or uncontrolled prop set and match `isMulti` to the shape of `index` or `defaultIndex`.

## Example

```tsx
import * as React from 'react';

import {
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionPanel,
} from 'react-magma-dom';

<Accordion isMulti>
  <AccordionItem>
    <AccordionButton>Details</AccordionButton>
    <AccordionPanel>More information</AccordionPanel>
  </AccordionItem>
</Accordion>;
```
