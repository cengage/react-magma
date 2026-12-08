import React from 'react';

import { isItemDisabled } from '../Select/utils';

export enum ComboboxFilterMode {
  automatic = 'automatic',
  external = 'external',
}

export function useComboboxItems<Item>(
  defaultItems: Item[] | undefined,
  items: Item[] | undefined,
  filterOptions?: {
    mode?: ComboboxFilterMode;
    inputValue: string;
    itemToString: (item: Item) => string;
    disableCreateItem?: boolean;
    createLabel: string;
  }
) {
  const afterInitialRender = React.useRef(false);
  const allItems = React.useRef(defaultItems || items || []);
  const [displayItems, setDisplayItems] = React.useState(
    defaultItems || items || []
  );
  const { mode, inputValue, itemToString, disableCreateItem, createLabel } =
    filterOptions || {};
  const visibleItems = React.useMemo(() => {
    if (
      mode !== ComboboxFilterMode.external ||
      !inputValue ||
      disableCreateItem ||
      displayItems.some(
        item => itemToString(item).toLowerCase() === inputValue.toLowerCase()
      )
    ) {
      return displayItems;
    }
    // This UI-only option is resolved before a native consumer receives Item.
    const createOption = {
      label: createLabel.replace(/\{inputValue\}/g, inputValue),
      value: inputValue,
      react_magma__created_item: true,
    } as unknown as Item;

    return [...displayItems, createOption];
  }, [
    displayItems,
    mode,
    inputValue,
    itemToString,
    disableCreateItem,
    createLabel,
  ]);

  function updateItemsRef(newItem: Item) {
    const newItems = [...allItems.current, newItem];

    allItems.current = newItems;
    setDisplayItems(newItems);
  }

  React.useEffect(() => {
    if (!afterInitialRender.current) {
      afterInitialRender.current = true;

      return;
    }
    const cleanItems = items || [];

    allItems.current = cleanItems;
    setDisplayItems(cleanItems);
  }, [items]);

  return [allItems, visibleItems, setDisplayItems, updateItemsRef] as const;
}

export interface FilteredHighlight<Item> {
  items: Item[];
  index: number;
}

/** Apply default filtering's highlight only after its list has committed. */
export function useFilteredHighlight<Item>(
  displayItems: Item[],
  isOpen: boolean,
  pending: React.MutableRefObject<FilteredHighlight<Item> | undefined>,
  setHighlightedIndex: (index: number) => void,
  external = false,
  itemDisabled: (item: Item, index: number) => boolean = isItemDisabled,
  getVisibleItems?: (items: Item[]) => Item[]
) {
  const previousItems = React.useRef(displayItems);
  const previousVisibleItems = React.useRef(displayItems);

  React.useEffect(() => {
    const visibleItems = external
      ? (getVisibleItems?.(displayItems) ?? displayItems)
      : displayItems;
    const changed =
      external &&
      (previousItems.current !== displayItems ||
        previousVisibleItems.current.length !== visibleItems.length ||
        previousVisibleItems.current.some(
          (item, index) => item !== visibleItems[index]
        ));

    previousItems.current = displayItems;
    previousVisibleItems.current = visibleItems;
    if (!isOpen) {
      pending.current = undefined;

      return;
    }
    const target =
      external && changed
        ? {
            items: displayItems,
            index: visibleItems.findIndex(
              (item, index) => !itemDisabled(item, index)
            ),
          }
        : pending.current;

    // Input callbacks may queue a different list during this same commit.
    // Wait for that exact list before Downshift validates the requested index.
    if (!target || target.items !== displayItems) {
      return;
    }
    pending.current = undefined;
    setHighlightedIndex(target.index);
  });
}

function inputValueInList(items, inputValue, itemToString) {
  return (
    items.current.filter(
      item => itemToString(item).toLowerCase() === inputValue.toLowerCase()
    ).length > 0
  );
}

export function defaultOnInputValueChange<Item>(
  changes,
  items,
  itemToString,
  disableCreateItem,
  setDisplayItems,
  queueHighlightedIndex: (index: number, items: Item[]) => void,
  onInputChange,
  createLabel,
  itemDisabled: (item: unknown, index: number) => boolean = isItemDisabled
) {
  const { inputValue: inputBaseValue, isOpen } = changes;

  if (isOpen) {
    const inputValue =
      typeof inputBaseValue === 'string'
        ? inputBaseValue
        : itemToString(inputBaseValue);

    const filteredItems = inputValue
      ? items.current
          .filter(item =>
            itemToString(item)
              .toLowerCase()
              .startsWith(inputValue.toLowerCase())
          )
          .concat(
            !disableCreateItem &&
              inputValue &&
              !inputValueInList(items, inputValue, itemToString)
              ? {
                  label: createLabel.replace(/\{inputValue\}/g, inputValue),
                  value: inputValue,
                  react_magma__created_item: true,
                }
              : null
          )
          .filter(Boolean)
      : items.current;

    const firstEnabledIndex = filteredItems.findIndex(
      (item, index) => !itemDisabled(item, index)
    );

    queueHighlightedIndex(firstEnabledIndex, filteredItems);
    setDisplayItems(filteredItems);
  }

  onInputChange &&
    typeof onInputChange === 'function' &&
    onInputChange(changes);
}
