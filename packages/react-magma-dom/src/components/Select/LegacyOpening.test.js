import React from 'react';

import { fireEvent, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useSelect as useNativeSelect } from 'downshift';

import { Select, SelectStateChangeTypes } from '.';

const items = ['Red', 'Blue', 'Green'];
const nativeTypes = useNativeSelect.stateChangeTypes;

// This owner keeps the documented legacy split: Click accepts open, while the
// helper action accepts highlight. Moving highlight into Click breaks it.
function LegacyOwner({ native, reducer, rejectOpen, rejectHighlight }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [highlightedIndex, setHighlightedIndex] = React.useState(-1);

  return (
    <Select
      labelText="Color"
      items={items}
      isOpen={isOpen}
      highlightedIndex={highlightedIndex}
      stateReducer={reducer}
      downshift={{ select: native }}
      onStateChange={changes => {
        if (
          changes.type === SelectStateChangeTypes.ToggleButtonClick &&
          !rejectOpen
        ) {
          setIsOpen(changes.isOpen);
        } else if (
          changes.type === SelectStateChangeTypes.FunctionSetHighlightedIndex &&
          !rejectHighlight
        ) {
          setHighlightedIndex(changes.highlightedIndex);
        } else if (
          changes.type === SelectStateChangeTypes.MenuKeyDownEscape ||
          changes.type === SelectStateChangeTypes.MenuBlur
        ) {
          setIsOpen(false);
          setHighlightedIndex(changes.highlightedIndex);
        }
      }}
    />
  );
}

it.each(['trigger', 'Escape', 'outside'])(
  'preserves repeated legacy controlled opening after %s closing',
  async close => {
    const nativeOpen = jest.fn();
    const user = userEvent.setup();
    const { getByRole } = render(
      <>
        <LegacyOwner native={{ onIsOpenChange: nativeOpen }} />
        <button>Outside</button>
      </>
    );
    const trigger = getByRole('combobox');

    for (let count = 0; count < 4; count++) {
      await user.click(trigger);
      const red = getByRole('option', { name: 'Red', exact: true });

      expect(red).toHaveAttribute('data-highlighted', 'true');
      expect(trigger).toHaveAttribute('aria-activedescendant', red.id);
      expect(trigger).toHaveFocus();
      if (close === 'trigger') await user.click(trigger);
      else if (close === 'Escape') await user.keyboard('{Escape}');
      else await user.click(getByRole('button', { name: 'Outside' }));
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    }
    expect(nativeOpen).toHaveBeenCalledTimes(8);
  }
);

it.each([false, true])(
  'does not add a legacy highlight write after a native writer (StrictMode=%s)',
  strict => {
    const nativeHighlight = jest.fn();
    const legacy = jest.fn();

    function Owner() {
      const [isOpen, setIsOpen] = React.useState(false);
      const [highlightedIndex, setHighlightedIndex] = React.useState(-1);

      return (
        <Select
          labelText="Color"
          items={items}
          isOpen={isOpen}
          highlightedIndex={highlightedIndex}
          downshift={{
            select: {
              onHighlightedIndexChange(changes) {
                nativeHighlight(changes);
                if (changes.type === nativeTypes.ToggleButtonClick) {
                  setHighlightedIndex(2);
                }
              },
            },
          }}
          onStateChange={changes => {
            legacy(changes);
            if (changes.type === SelectStateChangeTypes.ToggleButtonClick) {
              setIsOpen(true);
            }
            if (
              changes.type ===
              SelectStateChangeTypes.FunctionSetHighlightedIndex
            ) {
              setHighlightedIndex(changes.highlightedIndex);
            }
          }}
        />
      );
    }

    render(
      strict ? (
        <React.StrictMode>
          <Owner />
        </React.StrictMode>
      ) : (
        <Owner />
      )
    );
    fireEvent.click(document.querySelector('[role="combobox"]'));
    expect(
      document.querySelector('[data-highlighted="true"]')
    ).toHaveTextContent('Green');
    expect(nativeHighlight.mock.calls.map(([change]) => change.type)).toEqual([
      nativeTypes.ToggleButtonClick,
    ]);
    expect(
      legacy.mock.calls.some(
        ([change]) =>
          change.type === SelectStateChangeTypes.FunctionSetHighlightedIndex
      )
    ).toBe(false);
  }
);

it.each(['observer', 'reducer'])(
  'uses native initialization sequencing for a native highlight %s',
  slot => {
    const observer = jest.fn();
    const legacyReducer = jest.fn((_state, action) => action.changes);
    const native =
      slot === 'observer'
        ? { onHighlightedIndexChange: observer }
        : {
            stateReducer: (state, action) => {
              observer(action);
              return action.changes;
            },
          };
    const { getByRole, queryAllByRole } = render(
      <LegacyOwner native={native} reducer={legacyReducer} />
    );

    fireEvent.click(getByRole('combobox'));
    expect(
      queryAllByRole('option').filter(
        option => option.dataset.highlighted === 'true'
      )
    ).toHaveLength(0);
    expect(observer).toHaveBeenCalledTimes(1);
    if (slot === 'reducer') expect(legacyReducer).not.toHaveBeenCalled();
  }
);

it.each(['open', 'highlight'])(
  'respects a legacy owner rejecting %s without repeated actions',
  rejected => {
    const reducer = jest.fn((_state, action) => action.changes);
    const { getByRole, queryAllByRole } = render(
      <LegacyOwner
        reducer={reducer}
        rejectOpen={rejected === 'open'}
        rejectHighlight={rejected === 'highlight'}
      />
    );

    fireEvent.click(getByRole('combobox'));
    expect(getByRole('combobox')).toHaveAttribute(
      'aria-expanded',
      String(rejected !== 'open')
    );
    expect(
      queryAllByRole('option').filter(
        option => option.dataset.highlighted === 'true'
      )
    ).toHaveLength(0);
    expect(reducer.mock.calls.length).toBeLessThan(4);
  }
);

it('keeps the legacy reducer authoritative over the real initialization action', () => {
  const reducer = jest.fn((_state, action) => ({
    ...action.changes,
    ...(action.type === SelectStateChangeTypes.FunctionSetHighlightedIndex && {
      highlightedIndex: 2,
    }),
  }));
  const { getByRole } = render(<LegacyOwner reducer={reducer} />);

  fireEvent.click(getByRole('combobox'));
  expect(getByRole('option', { name: 'Green', exact: true })).toHaveAttribute(
    'data-highlighted',
    'true'
  );
});
