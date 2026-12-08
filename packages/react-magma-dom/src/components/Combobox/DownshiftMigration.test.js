import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useCombobox as upstreamCombobox } from 'downshift';

import { Combobox } from '.';

describe('legacy Combobox keyboard behavior', () => {
  it.each([false, true])(
    'clears the selected item on the first open-menu Escape (controlled=%s)',
    async controlled => {
      const onSelectedItemChange = jest.fn();

      function Consumer() {
        const [selectedItem, setSelectedItem] = React.useState('Red');

        return (
          <Combobox
            labelText="Colors"
            items={['Red', 'Blue']}
            {...(controlled
              ? { selectedItem }
              : { initialSelectedItem: 'Red' })}
            onSelectedItemChange={changes => {
              onSelectedItemChange(changes);
              setSelectedItem(changes.selectedItem);
            }}
          />
        );
      }

      render(<Consumer />);
      const input = screen.getByRole('combobox');

      await userEvent.click(input);
      expect(input).toHaveAttribute('aria-expanded', 'true');
      await userEvent.keyboard('{Escape}');
      expect(input).toHaveValue('');
      expect(input).toHaveAttribute('aria-expanded', 'false');
      expect(onSelectedItemChange).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItem: null })
      );
    }
  );

  it('clears the query on open-menu Escape while retaining selected chips', async () => {
    render(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue', 'Green']}
        initialSelectedItems={['Red']}
        isMulti
      />
    );
    const input = screen.getByRole('combobox');

    await userEvent.type(input, 'G');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Escape}');
    expect(input).toHaveValue('');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.getByRole('button', { name: 'clear item Red' })
    ).toBeInTheDocument();
  });

  it('allows Enter to submit the form when the open menu has no highlight', async () => {
    const onSubmit = jest.fn(event => event.preventDefault());

    render(
      <form onSubmit={onSubmit}>
        <Combobox labelText="Colors" items={['Red', 'Blue']} />
        <button type="submit">Submit</button>
      </form>
    );
    const input = screen.getByRole('combobox');

    await userEvent.click(input);
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(input.getAttribute('aria-activedescendant') || '').toBe('');
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});

describe('MultiCombobox chip removal from the input', () => {
  it.each([true, false])(
    'removes selected items with Backspace when the menu is open=%s',
    async isOpen => {
      render(
        <Combobox
          labelText="Colors"
          items={['Red', 'Blue', 'Green']}
          initialSelectedItems={['Red', 'Blue']}
          isMulti
          hasPersistentMenu
        />
      );

      const input = screen.getByRole('combobox');

      await userEvent.click(input);
      if (!isOpen) {
        await userEvent.keyboard('{Escape}');
      }
      expect(input).toHaveAttribute('aria-expanded', String(isOpen));
      expect(input).toHaveFocus();
      expect(input).toHaveValue('');

      await userEvent.keyboard('{Backspace}');
      expect(
        screen.queryByRole('button', { name: 'clear item Blue' })
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'clear item Red' })
      ).toBeInTheDocument();
      expect(input).toHaveFocus();

      await userEvent.keyboard('{Backspace}');
      expect(
        screen.queryByRole('button', { name: 'clear item Red' })
      ).not.toBeInTheDocument();
      expect(input).toHaveAttribute('aria-expanded', String(isOpen));
      expect(input).toHaveFocus();
    }
  );

  it.each([true, false])(
    'removes a chip from a nonempty query only at a collapsed start caret (open=%s)',
    async isOpen => {
      render(
        <Combobox
          labelText="Colors"
          items={['Red', 'Blue', 'Green']}
          initialSelectedItems={['Red', 'Blue']}
          isMulti
          hasPersistentMenu
          isOpen={isOpen}
        />
      );
      const input = screen.getByRole('combobox');

      await userEvent.type(input, 'Green');
      expect(input).toHaveAttribute('aria-expanded', String(isOpen));

      input.setSelectionRange(1, 1);
      await userEvent.keyboard('{Backspace}');
      expect(input).toHaveValue('reen');
      expect(
        screen.getByRole('button', { name: 'clear item Blue' })
      ).toBeInTheDocument();

      input.setSelectionRange(0, 1);
      await userEvent.keyboard('{Backspace}');
      expect(input).toHaveValue('een');
      expect(
        screen.getByRole('button', { name: 'clear item Blue' })
      ).toBeInTheDocument();

      input.setSelectionRange(0, 0);
      await userEvent.keyboard('{Backspace}');
      expect(input).toHaveValue('een');
      expect(
        screen.queryByRole('button', { name: 'clear item Blue' })
      ).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: 'clear item Red' })
      ).toBeInTheDocument();
    }
  );

  it('edits a nonempty query without removing selected items', async () => {
    render(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue', 'Green']}
        initialSelectedItems={['Red', 'Blue']}
        isMulti
        hasPersistentMenu
      />
    );

    const input = screen.getByRole('combobox');

    await userEvent.click(input);
    await userEvent.type(input, 'G');
    expect(input).toHaveValue('G');
    await userEvent.keyboard('{Backspace}');
    expect(input).toHaveValue('');
    expect(
      screen.getByRole('button', { name: 'clear item Blue' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'clear item Red' })
    ).toBeInTheDocument();
  });
});

// These exercise the consumer-visible integration, including native input refs.
describe.each([false, true])('Combobox migration (isMulti=%s)', isMulti => {
  it('calls the keyboard callback once per key and forwards the input ref', async () => {
    const onInputKeyDown = jest.fn();
    const innerRef = React.createRef();

    render(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue']}
        isMulti={isMulti}
        innerRef={innerRef}
        onInputKeyDown={onInputKeyDown}
      />
    );

    const input = screen.getByRole('combobox');

    expect(innerRef.current).toBe(input);
    await userEvent.click(input);
    await userEvent.keyboard('{ArrowDown}');
    expect(onInputKeyDown).toHaveBeenCalledTimes(1);
  });

  it('keeps disabled-only and empty menus unselected when pressing Enter', async () => {
    const onSelectedItemsChange = jest.fn();
    const onSelectedItemChange = jest.fn();

    const { rerender } = render(
      <Combobox
        labelText="Colors"
        items={[{ label: 'Red', value: 'red', disabled: true }]}
        isMulti={isMulti}
        disableCreateItem
        onSelectedItemChange={onSelectedItemChange}
        onSelectedItemsChange={onSelectedItemsChange}
      />
    );

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(onSelectedItemChange).not.toHaveBeenCalled();
    expect(onSelectedItemsChange).not.toHaveBeenCalled();
    rerender(<Combobox labelText="Colors" items={[]} isMulti={isMulti} />);
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByRole('combobox')).toHaveValue('');
  });
});

describe('controlled Combobox selection', () => {
  it('preserves a native veto of the controlled selection text update', () => {
    const reducer = jest.fn((state, action) =>
      action.type ===
      upstreamCombobox.stateChangeTypes.ControlledPropUpdatedSelectedItem
        ? state
        : action.changes
    );
    const downshift = { combobox: { stateReducer: reducer } };
    const { rerender } = render(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue']}
        selectedItem="Red"
        downshift={downshift}
      />
    );

    rerender(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue']}
        selectedItem={null}
        downshift={downshift}
      />
    );
    expect(screen.getByRole('combobox')).toHaveValue('Red');
    expect(reducer.mock.calls.map(([_state, action]) => action.type)).toEqual([
      upstreamCombobox.stateChangeTypes.ControlledPropUpdatedSelectedItem,
    ]);
  });

  it('preserves custom native commit text when the owner accepts the item', async () => {
    function Consumer() {
      const [selectedItem, setSelectedItem] = React.useState(null);

      return (
        <Combobox
          labelText="Colors"
          items={['Red', 'Blue']}
          selectedItem={selectedItem}
          downshift={{
            combobox: {
              onSelectedItemChange: changes =>
                setSelectedItem(changes.selectedItem),
              stateReducer: (_state, action) =>
                action.type === upstreamCombobox.stateChangeTypes.ItemClick
                  ? { ...action.changes, inputValue: 'Custom accepted text' }
                  : action.changes,
            },
          }}
        />
      );
    }

    render(<Consumer />);
    const input = screen.getByRole('combobox');

    await userEvent.click(input);
    await userEvent.click(screen.getByRole('option', { name: 'Blue' }));
    expect(input).toHaveValue('Custom accepted text');
  });

  it.each([false, true])(
    'does not duplicate normal controlled text updates (StrictMode=%s)',
    strict => {
      for (const objects of [false, true]) {
        const items = objects
          ? [
              { label: 'Red', value: 'red' },
              { label: 'Blue', value: 'blue' },
            ]
          : ['Red', 'Blue'];

        for (const next of [items[1], null]) {
          const onStateChange = jest.fn();
          const onInputValueChange = jest.fn();
          const downshift = { combobox: { onStateChange, onInputValueChange } };
          const wrapper = strict ? React.StrictMode : React.Fragment;
          const { rerender, unmount } = render(
            <Combobox
              labelText="Colors"
              items={items}
              selectedItem={items[0]}
              downshift={downshift}
            />,
            { wrapper }
          );

          rerender(
            <Combobox
              labelText="Colors"
              items={items}
              selectedItem={next}
              downshift={downshift}
            />
          );
          expect(screen.getByRole('combobox')).toHaveValue(next ? 'Blue' : '');
          expect(
            onStateChange.mock.calls.map(([changes]) => changes.type)
          ).toEqual([
            upstreamCombobox.stateChangeTypes.ControlledPropUpdatedSelectedItem,
          ]);
          expect(onInputValueChange).toHaveBeenCalledTimes(1);
          unmount();
        }
      }
    }
  );

  it('keeps explicit input control independent of an external selection change', () => {
    const { rerender } = render(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue']}
        selectedItem="Red"
        inputValue="Query"
      />
    );

    rerender(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue']}
        selectedItem={null}
        inputValue="Query"
      />
    );
    expect(screen.getByRole('combobox')).toHaveValue('Query');
  });

  it('retains native reducer text and notifies it only once after external clearing', () => {
    const onInputValueChange = jest.fn();
    const downshift = {
      combobox: {
        onInputValueChange,
        stateReducer: (_state, action) => ({
          ...action.changes,
          inputValue: 'Native text',
        }),
      },
    };
    const { rerender } = render(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue']}
        selectedItem="Red"
        downshift={downshift}
      />
    );

    rerender(
      <Combobox
        labelText="Colors"
        items={['Red', 'Blue']}
        selectedItem={null}
        downshift={downshift}
      />
    );
    expect(screen.getByRole('combobox')).toHaveValue('Native text');
    expect(onInputValueChange).toHaveBeenCalledTimes(1);
  });

  it('does not replace an editable query when a selected object keeps its key', () => {
    const items = [{ id: 1, label: 'Red' }];
    const itemToKey = item => item?.id;
    const itemToString = item => item?.label || '';
    const { rerender } = render(
      <Combobox
        labelText="Colors"
        items={items}
        selectedItem={items[0]}
        itemToKey={itemToKey}
        itemToString={itemToString}
      />
    );
    const input = screen.getByRole('combobox');

    fireEvent.change(input, { target: { value: 'Query' } });
    rerender(
      <Combobox
        labelText="Colors"
        items={items}
        selectedItem={{ ...items[0] }}
        itemToKey={itemToKey}
        itemToString={itemToString}
      />
    );
    expect(input).toHaveValue('Query');
  });

  it.each(['strings', 'objects'])(
    'supports null and reselection with %s',
    async shape => {
      const items =
        shape === 'strings'
          ? ['Red', 'Blue']
          : [
              { label: 'Red', value: 'red' },
              { label: 'Blue', value: 'blue' },
            ];

      function Consumer() {
        const [selectedItem, setSelectedItem] = React.useState(null);

        return (
          <>
            <Combobox
              labelText="Colors"
              items={items}
              selectedItem={selectedItem}
              onSelectionChange={setSelectedItem}
            />
            <button onClick={() => setSelectedItem(null)}>
              Clear externally
            </button>
          </>
        );
      }

      render(<Consumer />);
      const input = screen.getByRole('combobox');

      await userEvent.click(input);
      await userEvent.click(screen.getByRole('option', { name: 'Red' }));
      expect(input).toHaveValue('Red');
      await userEvent.click(
        screen.getByRole('button', { name: 'Clear externally' })
      );
      expect(input).toHaveValue('');
      await userEvent.click(input);
      await userEvent.click(screen.getByRole('option', { name: 'Blue' }));
      expect(input).toHaveValue('Blue');
    }
  );

  it('keeps custom keyed selections through recreated async options with duplicate text', async () => {
    const itemToString = item => item?.text || '';
    const itemToKey = item => item?.id;
    const selectedItem = { id: 2, text: 'Same' };
    const { rerender } = render(
      <Combobox
        labelText="Colors"
        items={[{ id: 1, text: 'Same' }, selectedItem]}
        itemToString={itemToString}
        itemToKey={itemToKey}
        selectedItem={selectedItem}
      />
    );

    rerender(
      <Combobox
        labelText="Colors"
        items={[
          { id: 1, text: 'Same' },
          { id: 2, text: 'Same' },
        ]}
        itemToString={itemToString}
        itemToKey={itemToKey}
        selectedItem={{ id: 2, text: 'Same' }}
      />
    );
    await userEvent.click(screen.getByRole('combobox'));
    const options = screen.getAllByRole('option');

    expect(options[0]).toHaveAttribute('aria-selected', 'false');
    expect(options[1]).toHaveAttribute('aria-selected', 'true');
  });
});

describe('custom scrolling', () => {
  it('lets scrollIntoView own scrolling without a second native scroll', async () => {
    const scrollIntoView = jest.fn();
    const nativeScroll = jest.fn();
    const previous = Element.prototype.scrollIntoView;

    Element.prototype.scrollIntoView = nativeScroll;
    try {
      render(
        <Combobox
          labelText="Colors"
          items={['Red', 'Blue']}
          scrollIntoView={scrollIntoView}
        />
      );
      const input = screen.getByRole('combobox');

      await userEvent.click(input);
      await userEvent.keyboard('{ArrowDown}');
      await new Promise(resolve => requestAnimationFrame(resolve));
      expect(scrollIntoView).toHaveBeenCalled();
      expect(nativeScroll).not.toHaveBeenCalled();
    } finally {
      Element.prototype.scrollIntoView = previous;
    }
  });
});

describe('created item notifications', () => {
  it('notifies nullable consumers with the transformed item, without a create placeholder', async () => {
    const onSelectionChange = jest.fn();

    render(
      <Combobox
        labelText="Colors"
        defaultItems={['Red']}
        onSelectionChange={onSelectionChange}
      />
    );
    await userEvent.type(screen.getByRole('combobox'), 'Azure');
    await userEvent.click(screen.getByRole('option'));
    expect(onSelectionChange).toHaveBeenCalledTimes(1);
    expect(onSelectionChange).toHaveBeenCalledWith('Azure');
  });
});

describe('async typeahead selection', () => {
  it('does not pass a missing selected item into the disabled predicate', async () => {
    render(
      <Combobox
        labelText="Colors"
        items={[{ id: 1, text: 'Available' }]}
        selectedItem={{ id: 2, text: 'Selected' }}
        isTypeahead
        itemToString={item => item?.text || ''}
        itemToKey={item => item?.id}
        isItemDisabled={item => Boolean(item.disabled)}
      />
    );

    await userEvent.click(screen.getByRole('combobox'));
    expect(screen.getByRole('combobox')).toHaveValue('Selected');
    expect(screen.getByRole('option', { name: 'Available' })).toBeVisible();
  });
});

describe('Create keyboard composition', () => {
  it.each([
    ['legacy single', false, {}],
    ['legacy multi', true, {}],
    [
      'legacy reducer single',
      false,
      { stateReducer: (_state, action) => action.changes },
    ],
    ['native single', false, { downshift: { combobox: {} } }],
    ['native multi', true, { downshift: { combobox: {} } }],
  ])(
    'waits for an ordinary Enter after IME confirmation (%s)',
    async (_name, isMulti, options) => {
      const onItemCreated = jest.fn();
      const onInputKeyDown = jest.fn();

      render(
        <Combobox
          labelText="Colors"
          isMulti={isMulti}
          items={['Red']}
          onItemCreated={onItemCreated}
          onInputKeyDown={onInputKeyDown}
          {...options}
        />
      );
      const input = screen.getByRole('combobox');

      await userEvent.type(input, 'Blue');
      onInputKeyDown.mockClear();
      fireEvent.keyDown(input, {
        key: 'Enter',
        keyCode: 229,
        which: 229,
        isComposing: true,
      });
      expect(onInputKeyDown).toHaveBeenCalledTimes(1);
      expect(onItemCreated).not.toHaveBeenCalled();
      expect(input).toHaveValue('Blue');
      expect(input).toHaveAttribute('aria-expanded', 'true');

      await userEvent.keyboard('{Enter}');
      expect(onItemCreated).toHaveBeenCalledTimes(1);
      expect(onItemCreated).toHaveBeenCalledWith('Blue');
      expect(input).toHaveAttribute('aria-expanded', 'false');
      if (isMulti) {
        expect(
          screen.getByRole('button', { name: 'clear item Blue' })
        ).toBeVisible();
        expect(input).toHaveValue('');
      } else {
        expect(input).toHaveValue('Blue');
      }
    }
  );

  it.each([false, true])(
    'preserves consumer Enter cancellation (multi=%s)',
    async isMulti => {
      const onItemCreated = jest.fn();

      render(
        <Combobox
          labelText="Colors"
          isMulti={isMulti}
          items={['Red']}
          downshift={{ combobox: {} }}
          onItemCreated={onItemCreated}
          onInputKeyDown={event => {
            if (event.key === 'Enter') {
              event.preventDefault();
              event.nativeEvent.preventDownshiftDefault = true;
            }
          }}
        />
      );
      const input = screen.getByRole('combobox');

      await userEvent.type(input, 'Blue');
      const accepted = fireEvent.keyDown(input, { key: 'Enter' });

      expect(accepted).toBe(false);
      expect(onItemCreated).not.toHaveBeenCalled();
      expect(input).toHaveValue('Blue');
      expect(input).toHaveAttribute('aria-expanded', 'true');
    }
  );
});

describe('Combobox input click realms', () => {
  it.each(
    [false, true].flatMap(inFrame =>
      [false, true].flatMap(isMulti =>
        [false, true].map(native => [inFrame, isMulti, native])
      )
    )
  )(
    'toggles input and surrounding control (iframe=%s, multi=%s, native=%s)',
    (inFrame, isMulti, native) => {
      const frame = inFrame ? document.createElement('iframe') : undefined;

      if (frame) document.body.appendChild(frame);
      const ownerWindow = frame?.contentWindow || window;
      const host = ownerWindow.document.createElement('div');

      ownerWindow.document.body.appendChild(host);
      const environment = {
        document: ownerWindow.document,
        Node: ownerWindow.Node,
        addEventListener: ownerWindow.addEventListener.bind(ownerWindow),
        removeEventListener: ownerWindow.removeEventListener.bind(ownerWindow),
      };
      const view = render(
        <Combobox
          labelText="Colors"
          isMulti={isMulti}
          items={['Red', 'Blue']}
          environment={environment}
          {...(native ? { downshift: { combobox: {} } } : {})}
        />,
        { container: host }
      );

      try {
        const input = view.getByRole('combobox');

        fireEvent.click(input);
        expect(input).toHaveAttribute('aria-expanded', 'true');
        expect(view.getByRole('listbox')).toBeVisible();
        fireEvent.click(input);
        expect(input).toHaveAttribute('aria-expanded', 'false');

        fireEvent.click(view.getByLabelText('toggle menu'));
        expect(input).toHaveAttribute('aria-expanded', 'true');
        fireEvent.click(view.getByLabelText('toggle menu'));
        expect(input).toHaveAttribute('aria-expanded', 'false');
      } finally {
        view.unmount();
        host.remove();
        frame?.remove();
      }
    }
  );
});
