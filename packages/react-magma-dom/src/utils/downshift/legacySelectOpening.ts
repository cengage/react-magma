import { useSelect } from 'downshift';
import type { UseSelectStateChange } from 'downshift';

import type { NativeSelectOptions, UseSelectProps } from './types';

/**
 * Temporary v5 opening protocol. Remove with the deprecated consumer API when
 * migrating to React 19; normal Magma opening policy stays in Select.
 */
export function restoreLegacySelectHighlight<Item>(
  props: Pick<UseSelectProps<Item>, 'onStateChange' | 'highlightedIndex'>,
  native: NativeSelectOptions<Item> | undefined,
  changes: UseSelectStateChange<Item>,
  setHighlightedIndex: (index: number) => void
) {
  if (
    changes.isOpen &&
    changes.type !== useSelect.stateChangeTypes.FunctionSetHighlightedIndex &&
    props.onStateChange &&
    props.highlightedIndex !== undefined &&
    !native?.onStateChange &&
    !native?.onHighlightedIndexChange &&
    !native?.stateReducer &&
    typeof changes.highlightedIndex === 'number'
  ) {
    // Use a real upstream action: legacy reducers may alter or reject it.
    // Native highlight configuration opts into native initialization, including
    // observer-only callbacks. Unrelated native observers retain this protocol.
    setHighlightedIndex(changes.highlightedIndex);
  }
}
