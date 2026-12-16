import * as React from 'react';

import { NativeMultipleSelectionOptions } from './types';
import { getItemKey, isSameItem } from '../../components/Select/utils';

function hasValue(item: unknown): item is { value: unknown } {
  return typeof item === 'object' && item !== null && 'value' in item;
}

/** Format accepted selection changes; Downshift owns publication and timing. */
export function useRemovalStatusMessage<Item>(
  initialItems: Item[],
  itemToString: (item: Item) => string,
  labelText: string,
  messages: { clearAnnounce?: string; removeItemAnnounce?: string },
  itemToKey?: (item: Item | null) => unknown
): NonNullable<NativeMultipleSelectionOptions<Item>['getA11yStatusMessage']> {
  const previous = React.useRef(initialItems);

  return ({ selectedItems }) => {
    const retained = new Set<number>();
    const remaining = [...selectedItems];

    // Reserve occurrences by exact identity, then value, then label fallback.
    for (const matches of [
      (before: Item, after: Item) =>
        (!!itemToKey ||
          before === after ||
          (hasValue(before) && hasValue(after))) &&
        isSameItem(before, after, itemToString, itemToKey),
      (before: Item, after: Item) =>
        !itemToKey &&
        hasValue(before) &&
        hasValue(after) &&
        getItemKey(before) === getItemKey(after),
      (before: Item, after: Item) =>
        !itemToKey &&
        !(hasValue(before) && hasValue(after)) &&
        itemToString(before) === itemToString(after),
    ]) {
      previous.current.forEach((item, index) => {
        if (retained.has(index)) {
          return;
        }
        const match = remaining.findIndex(next => matches(item, next));

        if (match >= 0) {
          retained.add(index);
          remaining.splice(match, 1);
        }
      });
    }
    const removed = previous.current.filter(
      (_item, index) => !retained.has(index)
    );

    previous.current = selectedItems;
    if (!removed.length) {
      return '';
    }
    const names = removed.map(itemToString).join(', ');

    return removed.length > 1 && selectedItems.length === 0
      ? (messages.clearAnnounce ?? '')
          .replace(/\{labelText\}/g, () => labelText)
          .replace(/\{selectedItems\}/g, () => names)
      : removed
          .map(item =>
            (messages.removeItemAnnounce ?? '').replace(
              /\{selectedItem\}/g,
              () => itemToString(item)
            )
          )
          .filter(Boolean)
          .join('. ');
  };
}
