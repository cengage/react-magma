import React from 'react';

import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCombobox as upstreamCombobox } from 'downshift';

import { Combobox } from '.';

async function chooseBlueWithKeyboard(user) {
  const input = screen.getByRole('combobox');

  await user.click(input);
  await user.keyboard('{ArrowDown}{Home}{ArrowDown}');
  expect(input).toHaveAttribute(
    'aria-activedescendant',
    screen.getByRole('option', { name: 'Blue' }).id
  );
  await user.keyboard('{Enter}');

  return input;
}

async function settleSelection() {
  await act(async () => {
    await new Promise(resolve => setTimeout(resolve, 600));
  });
}

describe('audited controlled Combobox compatibility', () => {
  it.each(['Red', null])(
    'retains the accepted %s display when a legacy owner does not accept Blue',
    async selectedItem => {
      const user = userEvent.setup();
      const observeOnly = jest.fn();

      render(
        <Combobox
          labelText="Color"
          items={['Red', 'Blue']}
          selectedItem={selectedItem}
          onSelectedItemChange={observeOnly}
        />
      );
      const input = await chooseBlueWithKeyboard(user);

      expect(observeOnly).toHaveBeenCalledTimes(1);
      expect(observeOnly).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItem: 'Blue' })
      );
      await settleSelection();
      expect(input).toHaveValue(selectedItem ?? '');
      await user.tab();
      expect(input).toHaveValue(selectedItem ?? '');
    }
  );

  it.each(['onIsOpenChange', 'onHighlightedIndexChange'])(
    'keeps legacy rejection with a native %s observer',
    async observerName => {
      const user = userEvent.setup();
      const observeSelection = jest.fn();
      const observeNative = jest.fn();

      render(
        <Combobox
          labelText="Color"
          items={['Red', 'Blue']}
          selectedItem="Red"
          onSelectedItemChange={observeSelection}
          downshift={{ combobox: { [observerName]: observeNative } }}
        />
      );
      const input = await chooseBlueWithKeyboard(user);

      await settleSelection();
      expect(input).toHaveValue('Red');
      expect(observeSelection).toHaveBeenCalledTimes(1);
      expect(observeSelection).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItem: 'Blue' })
      );
      expect(observeNative).toHaveBeenCalled();
    }
  );

  it('retains native selected-observer input independence and priority', async () => {
    const user = userEvent.setup();
    const observeLegacy = jest.fn();
    const observeNative = jest.fn();

    render(
      <Combobox
        labelText="Color"
        items={['Red', 'Blue']}
        selectedItem="Red"
        onSelectedItemChange={observeLegacy}
        downshift={{
          combobox: { onSelectedItemChange: observeNative },
        }}
      />
    );
    const input = await chooseBlueWithKeyboard(user);

    await settleSelection();
    expect(input).toHaveValue('Blue');
    expect(observeLegacy).not.toHaveBeenCalled();
    expect(observeNative).toHaveBeenCalledTimes(1);
    expect(observeNative).toHaveBeenCalledWith(
      expect.objectContaining({ selectedItem: 'Blue' })
    );
  });

  it('keeps ordinary query editing independent of an unchanged accepted item', async () => {
    const user = userEvent.setup();

    render(
      <Combobox labelText="Color" items={['Red', 'Blue']} selectedItem="Red" />
    );
    const input = screen.getByRole('combobox');

    await user.clear(input);
    await user.type(input, 'Bl');
    expect(input).toHaveValue('Bl');
    expect(screen.getByRole('option', { name: 'Blue' })).toBeVisible();
  });

  it('keeps explicitly controlled input authoritative after a rejected request', async () => {
    const user = userEvent.setup();

    render(
      <Combobox
        labelText="Color"
        items={['Red', 'Blue']}
        selectedItem="Red"
        inputValue="Query"
      />
    );
    const input = await chooseBlueWithKeyboard(user);

    await settleSelection();
    expect(input).toHaveValue('Query');
  });

  it('preserves native reducer text when it rejects the commit', async () => {
    const user = userEvent.setup();

    render(
      <Combobox
        labelText="Color"
        items={['Red', 'Blue']}
        selectedItem="Red"
        downshift={{
          combobox: {
            stateReducer: (state, action) =>
              action.type ===
              upstreamCombobox.stateChangeTypes.InputKeyDownEnter
                ? {
                    ...action.changes,
                    selectedItem: state.selectedItem,
                    inputValue: 'Kept by native',
                  }
                : action.changes,
          },
        }}
      />
    );
    const input = await chooseBlueWithKeyboard(user);

    await settleSelection();
    expect(input).toHaveValue('Kept by native');
  });

  it('shows an accepted selection from the legacy controlled owner', async () => {
    const user = userEvent.setup();

    function Consumer() {
      const [selectedItem, setSelectedItem] = React.useState('Red');

      return (
        <Combobox
          labelText="Color"
          items={['Red', 'Blue']}
          selectedItem={selectedItem}
          onSelectedItemChange={changes =>
            setSelectedItem(changes.selectedItem)
          }
        />
      );
    }

    render(<Consumer />);
    const input = await chooseBlueWithKeyboard(user);

    await settleSelection();
    expect(input).toHaveValue('Blue');
  });
});

function optionLabels() {
  return screen.queryAllByRole('option').map(option => option.textContent);
}

describe('audited Combobox filter ownership', () => {
  it.each([false, true])(
    'keeps legacy custom contains filtering without external mode (multi=%s)',
    async isMulti => {
      const user = userEvent.setup();
      const catalog = ['Red', 'Blue'];

      render(
        <Combobox
          labelText="Color"
          isMulti={isMulti}
          items={catalog}
          disableCreateItem
          onInputValueChange={(changes, setDisplayItems) =>
            setDisplayItems(
              catalog.filter(item =>
                item.toLowerCase().includes(changes.inputValue.toLowerCase())
              )
            )
          }
        />
      );
      await user.type(screen.getByRole('combobox'), 'l');
      expect(optionLabels()).toEqual(['Blue']);
    }
  );

  describe.each([false, true])(
    'native custom contains filtering (multi=%s)',
    isMulti => {
      it.each([
        [false, false],
        [true, false],
        [false, true],
        [true, true],
      ])(
        'uses external candidates (input controlled=%s, mixed=%s)',
        async (controlledInput, mixed) => {
          const user = userEvent.setup();
          const legacy = jest.fn();
          const native = jest.fn();
          const catalog = ['Red', 'Blue'];

          function Consumer() {
            const [items, setItems] = React.useState(catalog);
            const [query, setQuery] = React.useState('');

            return (
              <Combobox
                labelText="Color"
                isMulti={isMulti}
                items={items}
                filterMode="external"
                disableCreateItem
                {...(controlledInput ? { inputValue: query } : {})}
                {...(mixed ? { onInputValueChange: legacy } : {})}
                downshift={{
                  combobox: {
                    onInputValueChange: changes => {
                      native(changes);
                      setQuery(changes.inputValue);
                      setItems(
                        catalog.filter(item =>
                          item
                            .toLowerCase()
                            .includes(changes.inputValue.toLowerCase())
                        )
                      );
                    },
                  },
                }}
              />
            );
          }

          render(<Consumer />);
          await user.type(screen.getByRole('combobox'), 'l');
          expect(optionLabels()).toEqual(['Blue']);
          expect(screen.getByRole('combobox')).toHaveValue('l');
          expect(native).toHaveBeenCalledTimes(1);
          expect(native.mock.calls[0]).toHaveLength(1);
          expect(legacy).not.toHaveBeenCalled();
        }
      );

      it.each([undefined, 'automatic'])(
        'keeps automatic prefix filtering when mode=%s',
        async filterMode => {
          const user = userEvent.setup();

          render(
            <Combobox
              labelText="Color"
              isMulti={isMulti}
              items={['Red', 'Blue']}
              disableCreateItem
              filterMode={filterMode}
            />
          );
          const input = screen.getByRole('combobox');

          await user.type(input, 'l');
          expect(optionLabels()).toEqual([]);
          await user.clear(input);
          await user.type(input, 'Bl');
          expect(optionLabels()).toEqual(['Blue']);
        }
      );

      it('accepts an asynchronously delivered non-prefix result', async () => {
        const user = userEvent.setup();
        let deliver;

        function Consumer() {
          const [items, setItems] = React.useState([]);
          const [query, setQuery] = React.useState('');

          return (
            <Combobox
              labelText="Color"
              isMulti={isMulti}
              items={items}
              inputValue={query}
              filterMode="external"
              disableCreateItem
              downshift={{
                combobox: {
                  onInputValueChange: changes => {
                    setQuery(changes.inputValue);
                    deliver = () => setItems(['Blue']);
                  },
                },
              }}
            />
          );
        }

        render(<Consumer />);
        await user.type(screen.getByRole('combobox'), 'l');
        expect(optionLabels()).toEqual([]);
        act(() => deliver());
        expect(optionLabels()).toEqual(['Blue']);
        expect(screen.getByRole('combobox')).toHaveValue('l');
      });

      it.each(['pointer', 'keyboard'])(
        'retains normal creation from an externally filtered catalog (%s)',
        async activation => {
          const user = userEvent.setup();
          const transform = jest.fn(item => item.value.toUpperCase());
          const created = jest.fn();

          function Consumer() {
            const [catalog, setCatalog] = React.useState(['Red', 'Blue']);
            const [query, setQuery] = React.useState('');
            const items = React.useMemo(
              () =>
                catalog.filter(item =>
                  item.toLowerCase().includes(query.toLowerCase())
                ),
              [catalog, query]
            );

            return (
              <Combobox
                labelText="Color"
                isMulti={isMulti}
                items={items}
                filterMode="external"
                newItemTransform={transform}
                onItemCreated={item => {
                  created(item);
                  setCatalog(previous => [...previous, item]);
                }}
                downshift={{
                  combobox: {
                    onInputValueChange: changes => setQuery(changes.inputValue),
                  },
                }}
              />
            );
          }

          render(<Consumer />);
          const input = screen.getByRole('combobox');

          await user.type(input, 'Violet');
          if (activation === 'keyboard') {
            await user.keyboard('{ArrowDown}{Enter}');
          } else {
            await user.click(
              screen.getByRole('option', { name: 'Create "Violet"' })
            );
          }
          expect(transform).toHaveBeenCalledTimes(1);
          expect(transform).toHaveBeenCalledWith({
            label: 'Create "Violet"',
            value: 'Violet',
          });
          expect(created).toHaveBeenCalledTimes(1);
          expect(created).toHaveBeenCalledWith('VIOLET');
          if (isMulti) {
            expect(
              screen.getByRole('button', { name: 'clear item VIOLET' })
            ).toBeVisible();
          } else {
            expect(input).toHaveValue('VIOLET');
          }
        }
      );
    }
  );

  it.each([false, true])(
    'preserves disabled options and enabled highlighting in external mode (multi=%s)',
    async isMulti => {
      const user = userEvent.setup();
      const selected = jest.fn();
      const catalog = [
        { label: 'Blue', value: 'blue', disabled: true },
        { label: 'Yellow', value: 'yellow' },
      ];

      function Consumer() {
        const [items, setItems] = React.useState(catalog);

        return (
          <Combobox
            labelText="Color"
            isMulti={isMulti}
            items={items}
            filterMode="external"
            disableCreateItem
            downshift={{
              combobox: {
                onInputValueChange: changes =>
                  setItems(
                    catalog.filter(item =>
                      item.label
                        .toLowerCase()
                        .includes(changes.inputValue.toLowerCase())
                    )
                  ),
                onSelectedItemChange: selected,
              },
            }}
          />
        );
      }

      render(<Consumer />);
      const input = screen.getByRole('combobox');

      await user.type(input, 'l');
      const disabledOption = screen.getByRole('option', { name: 'Blue' });
      const enabledOption = screen.getByRole('option', { name: 'Yellow' });

      expect(disabledOption).toHaveAttribute('aria-disabled', 'true');
      expect(input).toHaveAttribute('aria-activedescendant', enabledOption.id);
      await user.click(disabledOption);
      expect(selected).not.toHaveBeenCalled();
      await user.click(enabledOption);
      expect(selected).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItem: catalog[1] })
      );
    }
  );

  it('highlights enabled unselected candidates after an external multi result refresh', async () => {
    const user = userEvent.setup();
    const catalog = [
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue', disabled: true },
      { label: 'Yellow', value: 'yellow' },
    ];
    let refresh;

    function Consumer() {
      const [items, setItems] = React.useState(catalog);

      refresh = () => setItems([...catalog]);

      return (
        <Combobox
          labelText="Color"
          isMulti
          items={items}
          selectedItems={[catalog[0]]}
          filterMode="external"
          disableCreateItem
        />
      );
    }

    render(<Consumer />);
    const input = screen.getByRole('combobox');

    await user.click(input);
    expect(optionLabels()).toEqual(['Blue', 'Yellow']);
    act(() => refresh());
    expect(input).toHaveAttribute(
      'aria-activedescendant',
      screen.getByRole('option', { name: 'Yellow' }).id
    );
  });

  it('retains controlled chips across candidate changes, supports removal and clears the accepted list', async () => {
    const user = userEvent.setup();
    const catalog = ['Red', 'Blue'];

    function Consumer() {
      const [query, setQuery] = React.useState('');
      const [selectedItems, setSelectedItems] = React.useState([]);
      const items = React.useMemo(
        () =>
          catalog.filter(item =>
            item.toLowerCase().includes(query.toLowerCase())
          ),
        [query]
      );

      return (
        <Combobox
          labelText="Color"
          isMulti
          isClearable
          items={items}
          inputValue={query}
          selectedItems={selectedItems}
          filterMode="external"
          disableCreateItem
          downshift={{
            combobox: {
              onInputValueChange: changes => setQuery(changes.inputValue),
            },
            multipleSelection: {
              onSelectedItemsChange: changes =>
                setSelectedItems(changes.selectedItems),
            },
          }}
        />
      );
    }

    render(<Consumer />);
    const input = screen.getByRole('combobox');

    await user.type(input, 'l');
    await user.click(screen.getByRole('option', { name: 'Blue' }));
    expect(
      screen.getByRole('button', { name: 'clear item Blue' })
    ).toBeVisible();
    await user.type(input, 'Re');
    expect(
      screen.getByRole('button', { name: 'clear item Blue' })
    ).toBeVisible();
    expect(optionLabels()).toEqual(['Red']);
    await user.click(screen.getByRole('button', { name: 'clear item Blue' }));
    expect(
      screen.queryByRole('button', { name: 'clear item Blue' })
    ).not.toBeInTheDocument();
    await user.clear(input);
    await user.type(input, 'l');
    await user.click(screen.getByRole('option', { name: 'Blue' }));
    await user.click(
      screen.getByRole('button', { name: /reset selection for Color/ })
    );
    expect(
      screen.queryByRole('button', { name: 'clear item Blue' })
    ).not.toBeInTheDocument();
    expect(input).toHaveValue('');
  });
});
