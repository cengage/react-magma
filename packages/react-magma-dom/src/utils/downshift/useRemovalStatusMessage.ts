import * as React from 'react';

import { NativeMultipleSelectionOptions } from './types';
import {
  getItemKey,
  getSelectedItemIndexes,
  isSameItem,
} from '../../components/Select/utils';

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
    const retained = getSelectedItemIndexes(
      previous.current,
      selectedItems,
      itemToString,
      itemToKey
    );

    if (!itemToKey) {
      const valueIndexes = previous.current
        .map((item, index) => (hasValue(item) ? index : -1))
        .filter(index => index >= 0);
      const remaining = selectedItems.filter(hasValue);

      valueIndexes.forEach(index => retained.delete(index));
      // Match unchanged occurrences before relabeled values, so duplicate
      // values retain their counts and announce the item actually removed.
      for (const matches of [
        (before: Item, after: Item) => isSameItem(before, after, itemToString),
        (before: Item, after: Item) => getItemKey(before) === getItemKey(after),
      ]) {
        valueIndexes.forEach(index => {
          if (retained.has(index)) {
            return;
          }
          const match = remaining.findIndex(item =>
            matches(previous.current[index], item)
          );

          if (match >= 0) {
            retained.add(index);
            remaining.splice(match, 1);
          }
        });
      }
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
