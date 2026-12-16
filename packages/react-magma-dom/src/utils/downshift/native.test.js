import React from 'react';

import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
  waitFor,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  useCombobox as upstreamCombobox,
  useSelect as upstreamSelect,
  useMultipleSelection as upstreamMultiple,
} from 'downshift';

import { Combobox } from '../../components/Combobox';
import { Select } from '../../components/Select';
import { useMultiStatusMessages } from './useMultiStatusMessages';

import {
  resolveNativeOptions,
  useCombobox,
  useSelect,
  useMultipleSelection,
} from '.';

function register(hook) {
  hook.getMenuProps({}, { suppressRefError: true });
  (hook.getInputProps || hook.getToggleButtonProps)(
    {},
    { suppressRefError: true }
  );

  return hook;
}

it.each([false, true])(
  'keeps typed Create navigation safe on Alt+ArrowUp, multi=%s',
  async isMulti => {
    const stringify = jest.fn(item => (item === null ? '' : item.name.trim()));
    render(
      <Combobox
        isMulti={isMulti}
        labelText="Typed creation"
        defaultItems={[{ name: 'Red' }]}
        downshift={{ combobox: { itemToString: stringify } }}
      />
    );
    await userEvent.type(screen.getByRole('combobox'), 'Re');
    await userEvent.keyboard('{End}{Alt>}{ArrowUp}{/Alt}');
    expect(screen.getByRole('option', { name: 'Red' })).toHaveAttribute(
      'data-highlighted',
      'true'
    );
    expect(stringify).not.toHaveBeenCalledWith(undefined);
    expect(screen.getByRole('listbox')).toBeVisible();
  }
);

describe.each([
  [Select, 'select'],
  [Combobox, 'combobox'],
])('multi native %s boundaries', (Component, group) => {
  it.each(['', 0, false])(
    'adds, removes and reselects falsy Item %p',
    async value => {
      const selected = jest.fn();
      render(
        <Component
          isMulti
          labelText="Falsy item"
          items={[value, 'Green']}
          downshift={{
            [group]: {
              itemToString: item => (item === value ? 'Falsy' : (item ?? '')),
            },
            multipleSelection: { onSelectedItemsChange: selected },
          }}
        />
      );
      for (let attempt = 0; attempt < 2; attempt++) {
        await userEvent.click(screen.getByRole('combobox'));
        await userEvent.click(screen.getByRole('option', { name: 'Falsy' }));
        expect(selected).toHaveBeenLastCalledWith(
          expect.objectContaining({ selectedItems: [value] })
        );
        await userEvent.click(
          screen.getByText('Falsy', { selector: 'button' })
        );
        expect(selected).toHaveBeenLastCalledWith(
          expect.objectContaining({ selectedItems: [] })
        );
      }
    }
  );

  it('publishes chip status when menu cleanup requests silence', async () => {
    const multiple = jest.fn(state =>
      state.selectedItems.length ? 'Chips Red selected' : 'Chips empty'
    );
    const { unmount } = render(
      <Component
        isMulti
        labelText="Status ownership"
        items={['Red', 'Green']}
        downshift={{
          [group]: { getA11yStatusMessage: () => '' },
          multipleSelection: { getA11yStatusMessage: multiple },
        }}
      />
    );
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(screen.getByRole('option', { name: 'Red' }));
    await waitFor(() =>
      expect(document.body).toHaveTextContent('Chips Red selected')
    );
    await userEvent.click(screen.getByText('Red', { selector: 'button' }));
    await waitFor(() => expect(document.body).toHaveTextContent('Chips empty'));
    unmount();
    expect(document.body).not.toHaveTextContent('Chips empty');
  });
});

describe('dual-native status publication', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('preserves original callback states, lets later meaningful menu text win, and clears silence', () => {
    const menu = jest.fn(state => state.text);
    const multiple = jest.fn(state => state.text);
    const { result } = renderHook(() => useMultiStatusMessages(menu, multiple));
    const chips = { selectedItems: ['Red'], text: 'Chip selected' };
    const opened = { isOpen: true, text: 'Menu opened' };
    act(() => {
      expect(result.current.multipleStatus(chips)).toBe('');
      result.current.menuStatus(opened);
      jest.advanceTimersByTime(200);
    });
    expect(multiple).toHaveBeenCalledTimes(1);
    expect(multiple.mock.calls[0][0]).toBe(chips);
    expect(menu).toHaveBeenCalledTimes(1);
    expect(menu.mock.calls[0][0]).toBe(opened);
    expect(document.body).toHaveTextContent('Menu opened');
    expect(document.body).not.toHaveTextContent('Chip selected');
    act(() => {
      result.current.menuStatus({ text: '' });
      jest.advanceTimersByTime(200);
    });
    expect(document.body).not.toHaveTextContent('Menu opened');
    act(() => {
      result.current.menuStatus({ text: 'Later' });
      jest.advanceTimersByTime(200);
      jest.advanceTimersByTime(499);
    });
    expect(document.body).toHaveTextContent('Later');
    act(() => jest.advanceTimersByTime(1));
    expect(document.body).not.toHaveTextContent('Later');
  });

  it('cancels local publication on ownership loss and uses the original callback for one hook', () => {
    const menu = jest.fn(() => 'Menu queued');
    const multiple = jest.fn(() => 'Chip queued');
    const { result, rerender, unmount } = renderHook(
      ({ chips }) => useMultiStatusMessages(menu, chips),
      { initialProps: { chips: multiple } }
    );
    act(() => result.current.multipleStatus({ selectedItems: ['Red'] }));
    rerender({ chips: undefined });
    act(() => jest.advanceTimersByTime(200));
    expect(document.body).not.toHaveTextContent('Chip queued');
    expect(result.current.menuStatus).toBe(menu);
    rerender({ chips: multiple });
    act(() => {
      result.current.menuStatus({});
      jest.advanceTimersByTime(200);
    });
    expect(document.body).toHaveTextContent('Menu queued');
    act(() => result.current.multipleStatus({ selectedItems: [] }));
    unmount();
    act(() => jest.advanceTimersByTime(1000));
    expect(document.body).not.toHaveTextContent('Chip queued');
    expect(document.body).not.toHaveTextContent('Menu queued');
  });

  it('isolates instances and moves publication to the new ownerDocument', () => {
    const otherDocument = document.implementation.createHTMLDocument('Other');
    const menu = () => '';
    const multiple = () => 'First instance';
    const first = renderHook(
      ({ environment }) => useMultiStatusMessages(menu, multiple, environment),
      { initialProps: { environment: undefined } }
    );
    const second = renderHook(() =>
      useMultiStatusMessages(menu, () => 'Second instance')
    );
    act(() => {
      first.result.current.multipleStatus({});
      second.result.current.multipleStatus({});
      jest.advanceTimersByTime(200);
    });
    expect(document.body).toHaveTextContent('First instance');
    expect(document.body).toHaveTextContent('Second instance');
    first.rerender({ environment: { document: otherDocument } });
    expect(document.body).not.toHaveTextContent('First instance');
    expect(document.body).toHaveTextContent('Second instance');
    act(() => {
      first.result.current.multipleStatus({});
      jest.advanceTimersByTime(200);
    });
    expect(otherDocument.body.textContent).toContain('First instance');
    first.unmount();
    expect(otherDocument.body.textContent).not.toContain('First instance');
    expect(document.body).toHaveTextContent('Second instance');
  });
});

describe.each([
  ['Select', useSelect, upstreamSelect],
  ['Combobox', useCombobox, upstreamCombobox],
])('native %s adapter contract', (_name, hook, upstream) => {
  it('delivers raw changed fields and suppresses only the replaced observer', () => {
    const native = jest.fn();
    const legacy = jest.fn();
    const independent = jest.fn();
    const { result } = renderHook(() =>
      register(
        hook({
          items: ['Red', 'Green'],
          onStateChange: legacy,
          onIsOpenChange: independent,
          native: { onStateChange: native },
        })
      )
    );

    act(() => result.current.openMenu());
    expect(native).toHaveBeenLastCalledWith({
      type: upstream.stateChangeTypes.FunctionOpenMenu,
      isOpen: true,
    });
    expect(legacy).not.toHaveBeenCalled();
    expect(independent).toHaveBeenCalled();
  });

  it.each([
    ['empty patch', () => ({}), false],
    ['previous state', state => state, false],
    ['proposal', (_state, action) => action.changes, true],
    ['partial patch', () => ({ isOpen: true }), true],
  ])(
    'applies a native reducer %s against previous state',
    (_label, reducer, open) => {
      const legacy = jest.fn((_state, action) => action.changes);
      const { result } = renderHook(() =>
        register(
          hook({
            items: ['Red'],
            stateReducer: legacy,
            native: { stateReducer: reducer },
          })
        )
      );

      act(() => result.current.openMenu());
      expect(result.current.isOpen).toBe(open);
      expect(legacy).not.toHaveBeenCalled();
    }
  );

  it('passes a full nullable state to specific native callbacks', () => {
    const native = jest.fn();
    const legacy = jest.fn();
    const { result } = renderHook(() =>
      register(
        hook({
          items: ['Red'],
          initialSelectedItem: 'Red',
          onSelectedItemChange: legacy,
          native: { onSelectedItemChange: native },
        })
      )
    );

    act(() => result.current.selectItem(null));
    expect(native).toHaveBeenLastCalledWith({
      type: upstream.stateChangeTypes.FunctionSelectItem,
      selectedItem: null,
      highlightedIndex: -1,
      isOpen: false,
      inputValue: expect.any(String),
    });
    expect(legacy).not.toHaveBeenCalled();
  });
});

it('routes native multiple-selection callbacks without converting their type', () => {
  const native = jest.fn();
  const legacy = jest.fn();
  const { result } = renderHook(() => {
    const result = useMultipleSelection({
      onStateChange: legacy,
      native: { onStateChange: native },
    });

    result.getDropdownProps({}, { suppressRefError: true });

    return result;
  });

  act(() => result.current.addSelectedItem('Red'));
  expect(native).toHaveBeenLastCalledWith({
    type: upstreamMultiple.stateChangeTypes.FunctionAddSelectedItem,
    selectedItems: ['Red'],
  });
  expect(legacy).not.toHaveBeenCalled();
});

describe.each([
  ['Select', Select, 'select'],
  ['Combobox', Combobox, 'combobox'],
])('native %s component integration', (_name, Component, group) => {
  it.each([false, true])(
    'keeps selection working with isMulti=%s',
    async isMulti => {
      const changed = jest.fn();
      const chips = jest.fn();
      const { container } = render(
        <Component
          labelText="Color"
          items={['Red', 'Green']}
          isMulti={isMulti}
          downshift={{
            [group]: { onSelectedItemChange: changed },
            ...(isMulti && {
              multipleSelection: { onSelectedItemsChange: chips },
            }),
          }}
        />
      );

      await userEvent.click(screen.getByRole('combobox'));
      await userEvent.click(screen.getByRole('option', { name: 'Green' }));
      expect(changed).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItem: 'Green' })
      );
      if (!isMulti && group === 'combobox') {
        expect(screen.getByRole('combobox')).toHaveValue('Green');
      } else {
        expect(container).toHaveTextContent('Green');
      }
      if (isMulti) {
        expect(chips).toHaveBeenCalledWith(
          expect.objectContaining({ selectedItems: ['Green'] })
        );
      }
    }
  );

  it('uses the native stringifier for both options and the selected label', async () => {
    render(
      <Component
        labelText="Color"
        items={[{ name: 'Green' }]}
        downshift={{ [group]: { itemToString: item => item?.name || '' } }}
      />
    );

    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(screen.getByRole('option', { name: 'Green' }));
    await waitFor(() =>
      expect(screen.getByRole('combobox')).toHaveTextContent(
        group === 'select' ? 'Green' : ''
      )
    );
    if (group === 'combobox') {
      expect(screen.getByRole('combobox')).toHaveValue('Green');
    }
  });
});

it('keeps a native menu observer independent from a legacy chips observer', async () => {
  const menu = jest.fn();
  const chips = jest.fn();
  render(
    <Select
      labelText="Color"
      items={['Red', 'Green']}
      isMulti
      onStateChange={chips}
      downshift={{ select: { onStateChange: menu } }}
    />
  );

  await userEvent.click(screen.getByRole('combobox'));
  await userEvent.click(screen.getByRole('option', { name: 'Green' }));
  expect(menu).toHaveBeenCalled();
  expect(chips).toHaveBeenCalledWith(
    expect.objectContaining({ selectedItems: ['Green'] })
  );
});

it('lets a controlled parent confirm native multi selection on rerender', async () => {
  const changed = jest.fn();
  const props = {
    labelText: 'Color',
    items: ['Red', 'Green'],
    isMulti: true,
    selectedItems: [],
    downshift: { multipleSelection: { onSelectedItemsChange: changed } },
  };
  const { rerender } = render(<Select {...props} />);
  await userEvent.click(screen.getByRole('combobox'));
  await userEvent.click(screen.getByRole('option', { name: 'Green' }));
  expect(changed).toHaveBeenCalledWith(
    expect.objectContaining({ selectedItems: ['Green'] })
  );
  expect(screen.getByRole('combobox')).not.toHaveTextContent('Green');
  rerender(<Select {...props} selectedItems={['Green']} />);
  expect(screen.getByRole('combobox')).toHaveTextContent('Green');
});

it('keeps native Combobox input observation separate from its default filtering', async () => {
  const native = jest.fn();
  const legacy = jest.fn();
  render(
    <Combobox
      labelText="Color"
      items={['Red', 'Green']}
      disableCreateItem
      onInputValueChange={legacy}
      downshift={{ combobox: { onInputValueChange: native } }}
    />
  );
  await userEvent.type(screen.getByRole('combobox'), 'Gre');
  expect(screen.getByRole('option', { name: 'Green' })).toBeInTheDocument();
  expect(screen.queryByRole('option', { name: 'Red' })).not.toBeInTheDocument();
  expect(native).toHaveBeenLastCalledWith(
    expect.objectContaining({ inputValue: 'Gre' })
  );
  expect(legacy).not.toHaveBeenCalled();
});

it('does not publish legacy status text when the native status callback requests silence', async () => {
  const legacy = jest.fn(() => 'Legacy status');
  const native = jest.fn(() => '');
  render(
    <Select
      labelText="Color"
      items={['Red', 'Green']}
      getA11yStatusMessage={legacy}
      downshift={{ select: { getA11yStatusMessage: native } }}
    />
  );
  await userEvent.click(screen.getByRole('combobox'));
  await new Promise(resolve => setTimeout(resolve, 250));
  expect(native).toHaveBeenCalled();
  expect(legacy).not.toHaveBeenCalled();
  expect(document.body).not.toHaveTextContent('Legacy status');
  expect(document.body).not.toHaveTextContent('Color list expanded');
});

it('uses actual v9 event constants for native observers in production', () => {
  const { execFileSync } = require('child_process');
  const script = `
    const {JSDOM} = require('jsdom');
    const dom = new JSDOM('<html><body><div id="root"></div></body></html>');
    global.window = dom.window;
    global.document = dom.window.document;
    global.navigator = dom.window.navigator;
    require('ts-node/register/transpile-only');
    const React = require('react');
    const {createRoot} = require('react-dom/client');
    const {flushSync} = require('react-dom');
    const adapter = require('./packages/react-magma-dom/src/utils/downshift');
    const hooks = {};
    const seen = [];
    let suppressed = 0;
    function Harness() {
      hooks.select = adapter.useSelect({items:['Red'], onStateChange(){suppressed++}, native: {
        onStateChange(changes){seen.push(['select', changes.type === adapter.DownshiftSelectStateChangeTypes.FunctionOpenMenu, typeof changes.type, changes.isOpen])}
      }});
      hooks.combo = adapter.useCombobox({items:['Red'], native: {
        onStateChange(changes){seen.push(['combo', changes.type === adapter.DownshiftComboboxStateChangeTypes.FunctionOpenMenu, typeof changes.type, changes.isOpen])}
      }});
      hooks.multi = adapter.useMultipleSelection({native: {
        onStateChange(changes){seen.push(['multi', changes.type === adapter.DownshiftMultipleSelectionStateChangeTypes.FunctionAddSelectedItem, typeof changes.type, changes.selectedItems[0]])}
      }});
      return null;
    }
    const root = createRoot(document.getElementById('root'));
    flushSync(() => root.render(React.createElement(Harness)));
    flushSync(() => hooks.select.openMenu());
    flushSync(() => hooks.combo.openMenu());
    flushSync(() => hooks.multi.addSelectedItem('Red'));
    flushSync(() => root.unmount());
    process.stdout.write(JSON.stringify({seen,suppressed}));
  `;
  const output = execFileSync(process.execPath, ['-e', script], {
    cwd: require('path').resolve(__dirname, '../../../../..'),
    env: {
      ...process.env,
      NODE_ENV: 'production',
      TS_NODE_COMPILER_OPTIONS: JSON.stringify({ module: 'commonjs' }),
    },
    encoding: 'utf8',
  });

  expect(JSON.parse(output)).toEqual({
    seen: [
      ['select', true, 'number', true],
      ['combo', true, 'number', true],
      ['multi', true, 'number', 'Red'],
    ],
    suppressed: 0,
  });
});

it('restores the legacy publisher on the first controlled update after native status is removed', () => {
  jest.useFakeTimers();
  const legacy = jest.fn(() => 'Legacy selected Red');
  const { rerender, unmount } = renderHook(
    options =>
      register(
        useSelect({
          items: ['Red'],
          getA11ySelectionMessage: legacy,
          ...options,
        })
      ),
    {
      initialProps: {
        native: { getA11yStatusMessage: () => '' },
        selectedItem: null,
      },
    }
  );

  rerender({ native: undefined, selectedItem: 'Red' });
  act(() => jest.advanceTimersByTime(200));
  expect(legacy).toHaveBeenCalledWith(
    expect.objectContaining({ selectedItem: 'Red' })
  );
  expect(document.body).toHaveTextContent('Legacy selected Red');
  unmount();
  jest.useRealTimers();
});

describe.each([false, true])('native created items, multi=%s', isMulti => {
  it.each(['click', 'Enter'])(
    'keeps custom Item values valid through creation by %s',
    async activation => {
      const seen = [];
      const created = jest.fn();
      const transform = jest.fn(item => ({ id: 2, name: item.value }));
      function observe(value) {
        if (value != null) {
          // A consumer is allowed to rely on its declared Item shape.
          seen.push(value);
        }
      }
      render(
        <Combobox
          labelText="Native create"
          items={[{ id: 1, name: 'Red' }]}
          newItemTransform={transform}
          onItemCreated={created}
          isMulti={isMulti}
          downshift={{
            combobox: {
              itemToString: item => item?.name ?? '',
              onSelectedItemChange: changes => observe(changes.selectedItem),
              onStateChange: changes => observe(changes.selectedItem),
              getA11yStatusMessage: state => {
                observe(state.selectedItem);

                return '';
              },
              stateReducer: (_state, action) => {
                observe(action.changes.selectedItem);
                action.props.items.forEach(observe);

                return action.changes;
              },
            },
            ...(isMulti && {
              multipleSelection: {
                onSelectedItemsChange: changes =>
                  changes.selectedItems.forEach(observe),
              },
            }),
          }}
        />
      );
      await userEvent.type(screen.getByRole('combobox'), 'Azure');
      if (activation === 'Enter') {
        await userEvent.keyboard('{Enter}');
      } else {
        await userEvent.click(screen.getByRole('option'));
      }
      expect(transform).toHaveBeenCalledTimes(1);
      expect(created).toHaveBeenCalledWith({ id: 2, name: 'Azure' });
      expect(seen.every(item => typeof item.name === 'string')).toBe(true);
      expect(seen.map(item => item.name.toLowerCase())).toContain('azure');
      if (isMulti) {
        expect(
          screen.getByRole('button', { name: 'clear item Azure' })
        ).toBeInTheDocument();
      } else {
        expect(screen.getByRole('combobox')).toHaveValue('Azure');
      }
    }
  );
});

it.each([
  ['Select', useSelect],
  ['Combobox', useCombobox],
])(
  'passes native state and normalized hook props to internal %s policy',
  (_name, hook) => {
    const policy = jest.fn((_state, action) => action.changes);
    const { result } = renderHook(() =>
      register(
        hook({
          items: ['Red'],
          internalStateReducer: policy,
          native: { stateReducer: (_state, action) => action.changes },
        })
      )
    );
    act(() => result.current.openMenu());
    const [state, action] = policy.mock.calls.at(-1);
    expect(state).not.toHaveProperty('keySoFar');
    expect(action.changes).not.toHaveProperty('keySoFar');
    expect(typeof action.props.itemToString).toBe('function');
  }
);

it.each(['Node', 'addEventListener', 'removeEventListener'])(
  'rejects conflicting %s in same-document hook environments',
  key => {
    const environment = {
      document,
      Node: window.Node,
      addEventListener: window.addEventListener.bind(window),
      removeEventListener: window.removeEventListener.bind(window),
    };
    const other = { ...environment, [key]: () => {} };
    expect(() =>
      resolveNativeOptions({ environment }, { environment: other })
    ).toThrow(/same environment/);
  }
);

it('uses the iframe document when navigating selected chips', async () => {
  const iframe = document.createElement('iframe');
  document.body.appendChild(iframe);
  const view = iframe.contentWindow;
  const environment = {
    document: view.document,
    Node: view.Node,
    addEventListener: view.addEventListener.bind(view),
    removeEventListener: view.removeEventListener.bind(view),
  };
  const user = userEvent.setup({ document: view.document });
  const container = view.document.createElement('div');
  view.document.body.appendChild(container);
  const result = render(
    <Select
      labelText="Frame colors"
      isMulti
      items={['Red', 'Green']}
      initialSelectedItems={['Red', 'Green']}
      downshift={{ multipleSelection: { environment } }}
    />,
    { container, baseElement: view.document.body }
  );
  act(() => result.getByRole('combobox').focus());
  await user.keyboard('{ArrowLeft}');
  expect(view.document.activeElement).toBe(
    result.getByRole('button', { name: 'clear item Green' })
  );
  await user.keyboard('{ArrowLeft}');
  expect(view.document.activeElement).toBe(
    result.getByRole('button', { name: 'clear item Red' })
  );
  result.unmount();
  iframe.remove();
});

describe.each([
  ['Select', Select],
  ['Combobox', Combobox],
])('native chip notifications in %s', (_name, Component) => {
  it.each(['click', 'Backspace'])(
    'keeps removal and status ownership consistent via %s',
    async activation => {
      const changed = jest.fn();
      const status = jest.fn(() => '');
      render(
        <Component
          labelText="Native removal"
          isMulti
          isClearable
          items={['Red', 'Green']}
          initialSelectedItems={['Red', 'Green']}
          getA11yRemovalMessage={() => 'Legacy Green removed'}
          downshift={{
            multipleSelection: {
              onSelectedItemsChange: changed,
              getA11yStatusMessage: status,
            },
          }}
        />
      );
      const input = screen.getByRole('combobox');
      if (activation === 'Backspace') {
        act(() => input.focus());
        await userEvent.keyboard('{ArrowLeft}{Backspace}');
        expect(
          screen.getByRole('button', { name: 'clear item Red' })
        ).toHaveFocus();
      } else {
        await userEvent.click(
          screen.getByText('Green', { selector: 'button' })
        );
      }
      expect(changed).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItems: ['Red'] })
      );
      expect(
        screen.queryByText('Green', { selector: 'button' })
      ).not.toBeInTheDocument();
      await new Promise(resolve => setTimeout(resolve, 250));
      expect(status).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItems: ['Red'] })
      );
      expect(document.body).not.toHaveTextContent('Legacy Green removed');
      expect(document.body).not.toHaveTextContent('Green has been removed');
      expect(
        document.getElementById(input.getAttribute('aria-controls'))
      ).toBeInTheDocument();
    }
  );
});

it('publishes a native status message and cleans up a pending message on unmount', async () => {
  const { result, unmount } = renderHook(() =>
    register(
      useSelect({
        items: ['Red'],
        native: {
          getA11yStatusMessage: state =>
            state.isOpen ? 'Native opened' : 'Native closed',
        },
      })
    )
  );
  act(() => result.current.openMenu());
  await waitFor(() => expect(document.body).toHaveTextContent('Native opened'));
  act(() => result.current.closeMenu());
  unmount();
  await new Promise(resolve => setTimeout(resolve, 250));
  expect(document.body).not.toHaveTextContent('Native closed');
  expect(document.body).not.toHaveTextContent('Native opened');
});

it('keeps controlled multi Combobox chips unchanged until the parent confirms updates', async () => {
  const changed = jest.fn();
  const props = {
    labelText: 'Controlled native chips',
    items: ['Red', 'Green'],
    isMulti: true,
    selectedItems: [],
    downshift: { multipleSelection: { onSelectedItemsChange: changed } },
  };
  const { rerender } = render(<Combobox {...props} />);
  await userEvent.click(screen.getByRole('combobox'));
  await userEvent.click(screen.getByRole('option', { name: 'Green' }));
  expect(changed).toHaveBeenCalledWith(
    expect.objectContaining({ selectedItems: ['Green'] })
  );
  expect(
    screen.queryByRole('button', { name: 'clear item Green' })
  ).not.toBeInTheDocument();
  rerender(<Combobox {...props} selectedItems={['Green']} />);
  await userEvent.click(
    screen.getByRole('button', { name: 'clear item Green' })
  );
  expect(changed).toHaveBeenLastCalledWith(
    expect.objectContaining({ selectedItems: [] })
  );
  expect(
    screen.getByRole('button', { name: 'clear item Green' })
  ).toBeInTheDocument();
  rerender(<Combobox {...props} selectedItems={[]} />);
  expect(
    screen.queryByRole('button', { name: 'clear item Green' })
  ).not.toBeInTheDocument();
});

it.each(['ArrowDown', 'End'])(
  'keeps the native Create action reachable with %s beside real matches',
  async key => {
    const selected = jest.fn();
    render(
      <Combobox
        labelText="Create beside match"
        defaultItems={['Red']}
        downshift={{ combobox: { onSelectedItemChange: selected } }}
      />
    );
    const input = screen.getByRole('combobox');
    await userEvent.type(input, 'Re');
    await userEvent.keyboard(`{${key}}`);
    const create = screen.getByRole('option', { name: 'Create "Re"' });
    expect(create).toHaveAttribute('data-highlighted', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', create.id);
    await userEvent.keyboard('{Enter}');
    expect(selected).toHaveBeenCalledWith(
      expect.objectContaining({ selectedItem: 'Re' })
    );
    expect(input).toHaveValue('Re');
  }
);

it('does not pass a native Create action to typed display/key/disabled functions', async () => {
  const red = { id: 1, name: 'Red' };
  const selected = jest.fn();
  render(
    <Combobox
      labelText="Typed native UI"
      defaultItems={[red]}
      initialSelectedItem={red}
      itemToKey={item => item?.id.toString()}
      isItemDisabled={item => item.name.startsWith('Disabled')}
      newItemTransform={item => ({ id: 2, name: item.value })}
      downshift={{
        combobox: {
          itemToString: item => item?.name.trim() ?? '',
          onSelectedItemChange: selected,
        },
      }}
    />
  );
  const input = screen.getByRole('combobox');
  await userEvent.clear(input);
  await userEvent.type(input, 'Azure');
  await userEvent.click(screen.getByRole('option', { name: 'Create "Azure"' }));
  expect(selected).toHaveBeenCalledWith(
    expect.objectContaining({ selectedItem: { id: 2, name: 'Azure' } })
  );
  expect(input).toHaveValue('Azure');
});

it('reports the actual v9 selection action after native creation cleanup', async () => {
  const selected = jest.fn();
  render(
    <Combobox
      labelText="Created action"
      defaultItems={['Red']}
      downshift={{ combobox: { onSelectedItemChange: selected } }}
    />
  );
  await userEvent.type(screen.getByRole('combobox'), 'Azure');
  await userEvent.click(screen.getByRole('option'));
  expect(selected).toHaveBeenCalledWith(
    expect.objectContaining({
      type: upstreamCombobox.stateChangeTypes.FunctionSelectItem,
      selectedItem: 'Azure',
      isOpen: false,
    })
  );
});

describe.each([false, true])(
  'native Create after disabled options, multi=%s',
  isMulti => {
    it.each(['bounded', 'circular'])(
      'skips disabled suffix before Create in %s mode',
      async navigationMode => {
        const selected = jest.fn();
        render(
          <Combobox
            labelText="Disabled suffix"
            defaultItems={['Red', 'Rejected', 'Reserved']}
            isMulti={isMulti}
            navigationMode={navigationMode}
            isItemDisabled={item => item !== 'Red'}
            downshift={{ combobox: { onSelectedItemChange: selected } }}
          />
        );
        const input = screen.getByRole('combobox');
        await userEvent.type(input, 'Re');
        await userEvent.keyboard('{ArrowDown}');
        const create = screen.getByRole('option', { name: 'Create "Re"' });
        expect(create).toHaveAttribute('data-highlighted', 'true');
        expect(input).toHaveAttribute('aria-activedescendant', create.id);
        await userEvent.keyboard('{Enter}');
        expect(selected).toHaveBeenCalledWith(
          expect.objectContaining({ selectedItem: 'Re' })
        );
      }
    );
  }
);

it.each([
  ['PageDown', 'Red'],
  ['PageUp', 'Create "Re"'],
])(
  'preserves Downshift paging with a Create action for %s',
  async (key, name) => {
    render(
      <Combobox
        labelText="Native paging"
        defaultItems={['Red']}
        downshift={{ combobox: {} }}
      />
    );
    await userEvent.type(screen.getByRole('combobox'), 'Re');
    await userEvent.keyboard(`{${key}}`);
    expect(screen.getByRole('option', { name })).toHaveAttribute(
      'data-highlighted',
      'true'
    );
  }
);

it('restores committed text when a legacy reducer vetoes a combobox selection, while allowing queries', async () => {
  render(
    <Combobox
      labelText="Coherent veto"
      items={['Red', 'Green']}
      initialSelectedItem="Red"
      stateReducer={(state, action) => ({
        ...action.changes,
        selectedItem: state.selectedItem,
      })}
    />
  );
  const input = screen.getByRole('combobox');
  await userEvent.clear(input);
  await userEvent.type(input, 'Green');
  expect(input).toHaveValue('Green');
  await userEvent.click(await screen.findByRole('option', { name: 'Green' }));
  expect(input).toHaveValue('Red');
  await userEvent.tab();
  expect(input).toHaveValue('Red');
});

describe.each([
  ['Select', Select],
  ['Combobox', Combobox],
])('Magma removal through Downshift in %s', (_name, Component) => {
  it.each(['click', 'clear', 'keyboard'])(
    'announces accepted %s removal once through the upstream region',
    async activation => {
      const legacy = jest.fn(() => 'CUSTOM must stay disabled');
      render(
        <Component
          labelText="Colors"
          isMulti
          isClearable
          items={['Red', 'Green']}
          initialSelectedItems={['Red', 'Green']}
          getA11yRemovalMessage={legacy}
        />
      );
      if (activation === 'clear') {
        await userEvent.click(
          screen.getByRole('button', { name: /reset selection/i })
        );
      } else if (activation === 'keyboard') {
        act(() => screen.getByRole('combobox').focus());
        await userEvent.keyboard('{ArrowLeft}{Backspace}');
      } else {
        await userEvent.click(
          screen.getByText('Green', { selector: 'button' })
        );
      }
      const message =
        activation === 'clear'
          ? 'Colors has been cleared. Red, Green were removed'
          : 'Green has been removed';
      await waitFor(() =>
        expect(
          document.getElementById('a11y-status-message')
        ).toHaveTextContent(message)
      );
      expect(legacy).not.toHaveBeenCalled();
      expect(screen.getAllByText(message)).toHaveLength(1);
    }
  );
  it('does not announce a removal rejected by the controlled owner', async () => {
    render(
      <Component
        labelText="Held colors"
        isMulti
        isClearable
        items={['Red', 'Green']}
        selectedItems={['Red', 'Green']}
      />
    );
    await userEvent.click(screen.getByText('Green', { selector: 'button' }));
    await new Promise(resolve => setTimeout(resolve, 250));
    expect(document.body).not.toHaveTextContent('Green has been removed');
    expect(
      screen.getByText('Green', { selector: 'button' })
    ).toBeInTheDocument();
  });
});

it.each(['legacy', 'native'])(
  'keeps the query editable and rejects Enter coherently through %s',
  async contract => {
    const reducer = (state, action) => ({
      ...action.changes,
      selectedItem: state.selectedItem,
      ...(contract === 'native' &&
      action.changes.selectedItem !== state.selectedItem
        ? { inputValue: state.selectedItem ?? '' }
        : {}),
    });
    render(
      <Combobox
        labelText="Enter veto"
        items={['Red', 'Green']}
        initialSelectedItem="Red"
        {...(contract === 'native'
          ? { downshift: { combobox: { stateReducer: reducer } } }
          : { stateReducer: reducer })}
      />
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, 'Green');
    expect(input).toHaveValue('Green');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(input).toHaveValue('Red');
  }
);

describe.each([
  ['Select', Select, 'select'],
  ['Combobox', Combobox, 'combobox'],
])('accepted removal lifecycle in %s', (_name, Component, group) => {
  it('announces prop removals without a Clear all control and ignores recreated keyed objects', async () => {
    const first = [
      { id: 1, name: 'Red' },
      { id: 2, name: 'Green' },
    ];
    const props = {
      isMulti: true,
      labelText: 'Objects',
      itemToString: item => item?.name ?? '',
      itemToKey: item => item?.id,
    };
    const { rerender } = render(
      <Component {...props} items={first} selectedItems={first} />
    );
    const recreated = first.map(item => ({ ...item }));
    rerender(
      <Component {...props} items={recreated} selectedItems={recreated} />
    );
    await new Promise(resolve => setTimeout(resolve, 250));
    expect(document.body).not.toHaveTextContent('has been removed');
    rerender(
      <Component {...props} items={recreated} selectedItems={[recreated[0]]} />
    );
    await waitFor(() =>
      expect(document.getElementById('a11y-status-message')).toHaveTextContent(
        'Green has been removed'
      )
    );
  });
  it('keeps a removal message when a native menu status callback is also configured', async () => {
    render(
      <Component
        isMulti
        labelText="Combined status"
        items={['Red', 'Green']}
        initialSelectedItems={['Red', 'Green']}
        downshift={{ [group]: { getA11yStatusMessage: () => '' } }}
      />
    );
    await userEvent.click(screen.getByText('Green', { selector: 'button' }));
    await waitFor(() =>
      expect(screen.getByText('Green has been removed')).toBeInTheDocument()
    );
    expect(screen.getAllByText('Green has been removed')).toHaveLength(1);
  });
});

describe.each([
  ['Select', Select],
  ['Combobox', Combobox],
])('truthful removal identity in %s', (_name, Component) => {
  it('does not announce recreated standard options as removed', async () => {
    const items = [
      { label: 'Red', value: 1 },
      { label: 'Green', value: 2 },
    ];
    const { rerender } = render(
      <Component
        isMulti
        labelText="Stable options"
        items={items}
        selectedItems={items}
      />
    );
    const recreated = items.map(item => ({ ...item }));
    rerender(
      <Component
        isMulti
        labelText="Stable options"
        items={recreated}
        selectedItems={recreated}
      />
    );
    await new Promise(resolve => setTimeout(resolve, 250));
    expect(document.body).not.toHaveTextContent('were removed');
    expect(document.body).not.toHaveTextContent('has been removed');
  });
  it('does not call a partial batch removal a cleared field', async () => {
    const items = ['Red', 'Green', 'Blue'];
    const { rerender } = render(
      <Component
        isMulti
        labelText="Partial colors"
        items={items}
        selectedItems={items}
      />
    );
    rerender(
      <Component
        isMulti
        labelText="Partial colors"
        items={items}
        selectedItems={['Blue']}
      />
    );
    await waitFor(() =>
      expect(document.getElementById('a11y-status-message')).toHaveTextContent(
        'Red has been removed. Green has been removed'
      )
    );
    expect(document.body).not.toHaveTextContent(
      'Partial colors has been cleared'
    );
  });
  it('does not announce an invalid initial value on the first valid update', async () => {
    render(
      <Component
        isMulti
        labelText="Valid colors"
        items={['Red', 'Green']}
        initialSelectedItems={['Invalid', 'Red']}
      />
    );
    await userEvent.click(screen.getByRole('combobox'));
    await userEvent.click(await screen.findByRole('option', { name: 'Green' }));
    await new Promise(resolve => setTimeout(resolve, 250));
    expect(document.body).not.toHaveTextContent('Invalid has been removed');
  });
});

it('cancels queued native chip text when ownership returns to the Magma formatter', async () => {
  const props = {
    isMulti: true,
    labelText: 'Ownership',
    items: ['Red', 'Green'],
    initialSelectedItems: ['Red', 'Green'],
  };
  const menu = { getA11yStatusMessage: () => '' };
  const { rerender } = render(
    <Select
      {...props}
      downshift={{
        select: menu,
        multipleSelection: { getA11yStatusMessage: () => 'Old owner removal' },
      }}
    />
  );
  await userEvent.click(screen.getByText('Green', { selector: 'button' }));
  rerender(<Select {...props} downshift={{ select: menu }} />);
  await new Promise(resolve => setTimeout(resolve, 250));
  expect(document.body).not.toHaveTextContent('Old owner removal');
});

describe.each(['legacy-partial', 'legacy-spread', 'native'])(
  'separate creation and selection through %s',
  api => {
    it.each(['click', 'Enter'])(
      'creates the real item once but retains Red when selection is vetoed by %s',
      async activation => {
        const created = jest.fn();
        const selected = jest.fn();
        const transform = jest.fn(item => item.value);
        function Harness() {
          const [items, setItems] = React.useState(['Red']);
          const reducer = (state, action) => {
            if (api === 'native') {
              return action.changes.selectedItem !== state.selectedItem
                ? {
                    ...action.changes,
                    selectedItem: state.selectedItem,
                    inputValue: state.selectedItem ?? '',
                  }
                : action.changes;
            }
            return {
              ...(api === 'legacy-spread' ? action.changes : {}),
              selectedItem: state.selectedItem,
            };
          };
          return (
            <Combobox
              labelText="Create without selecting"
              items={items}
              initialSelectedItem="Red"
              newItemTransform={transform}
              onItemCreated={item => {
                created(item);
                setItems(old => [...old, item]);
              }}
              onSelectedItemChange={selected}
              {...(api === 'native'
                ? { downshift: { combobox: { stateReducer: reducer } } }
                : { stateReducer: reducer })}
            />
          );
        }
        render(<Harness />);
        const input = screen.getByRole('combobox');
        await userEvent.clear(input);
        await userEvent.type(input, 'Blue');
        const option = await screen.findByRole('option', {
          name: 'Create "Blue"',
        });
        if (activation === 'click') await userEvent.click(option);
        else await userEvent.keyboard('{Enter}');
        expect(transform).toHaveBeenCalledTimes(1);
        expect(created).toHaveBeenCalledTimes(1);
        expect(created).toHaveBeenCalledWith('Blue');
        expect(selected).not.toHaveBeenCalled();
        expect(input).toHaveValue('Red');
        await userEvent.clear(input);
        await userEvent.type(input, 'Blue');
        expect(
          await screen.findByRole('option', { name: 'Blue', exact: true })
        ).toBeVisible();
        expect(
          screen.queryByRole('option', { name: /Create/ })
        ).not.toBeInTheDocument();
        expect(created).toHaveBeenCalledTimes(1);
      }
    );
    it('does not create an item on Enter when disableCreateItem is set', async () => {
      const created = jest.fn();
      const transform = jest.fn(item => item.value);
      const reducer = (state, action) => ({
        ...(api === 'legacy-partial' ? {} : action.changes),
        selectedItem: state.selectedItem,
      });
      render(
        <Combobox
          labelText="Creation disabled"
          items={['Red']}
          initialSelectedItem="Red"
          disableCreateItem
          newItemTransform={transform}
          onItemCreated={created}
          {...(api === 'native'
            ? { downshift: { combobox: { stateReducer: reducer } } }
            : { stateReducer: reducer })}
        />
      );
      const input = screen.getByRole('combobox');
      await userEvent.clear(input);
      await userEvent.type(input, 'Blue');
      expect(
        screen.queryByRole('option', { name: /Create/ })
      ).not.toBeInTheDocument();
      await userEvent.keyboard('{Enter}');
      await userEvent.tab();
      expect(created).not.toHaveBeenCalled();
      expect(transform).not.toHaveBeenCalled();
      expect(input).toHaveValue('Red');
    });
  }
);

it.each(['click', 'Enter'])(
  'keeps an uncontrolled created item available after a partial legacy veto by %s',
  async activation => {
    const transform = jest.fn(item => item.value);
    render(
      <Combobox
        labelText="Uncontrolled creation"
        defaultItems={['Red']}
        initialSelectedItem="Red"
        newItemTransform={transform}
        stateReducer={state => ({ selectedItem: state.selectedItem })}
      />
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, 'Blue');
    if (activation === 'click')
      await userEvent.click(
        await screen.findByRole('option', { name: 'Create "Blue"' })
      );
    else await userEvent.keyboard('{Enter}');
    expect(transform).toHaveBeenCalledTimes(1);
    expect(input).toHaveValue('Red');
    await userEvent.clear(input);
    await userEvent.type(input, 'Blue');
    expect(
      await screen.findByRole('option', { name: 'Blue', exact: true })
    ).toBeVisible();
    expect(
      screen.queryByRole('option', { name: /Create/ })
    ).not.toBeInTheDocument();
  }
);

it('preserves explicitly customized legacy input text after creating an unselected object item', async () => {
  const red = { label: 'Red', value: 'red' };
  const created = jest.fn();
  const transform = jest.fn(item => ({
    label: item.value,
    value: item.value.toLowerCase(),
  }));
  function Harness() {
    const [items, setItems] = React.useState([red]);
    return (
      <Combobox
        labelText="Object creation"
        items={items}
        initialSelectedItem={red}
        newItemTransform={transform}
        onItemCreated={item => {
          created(item);
          setItems(old => [...old, item]);
        }}
        stateReducer={(state, action) =>
          action.changes.selectedItem !== state.selectedItem
            ? { selectedItem: state.selectedItem, inputValue: 'Custom text' }
            : action.changes
        }
      />
    );
  }
  render(<Harness />);
  const input = screen.getByRole('combobox');
  await userEvent.clear(input);
  await userEvent.type(input, 'Blue');
  await userEvent.click(
    await screen.findByRole('option', { name: 'Create "Blue"' })
  );
  expect(transform).toHaveBeenCalledTimes(1);
  expect(created).toHaveBeenCalledTimes(1);
  expect(created).toHaveBeenCalledWith({ label: 'Blue', value: 'blue' });
  expect(input).toHaveValue('Custom text');
});

it.each(['legacy', 'native'])(
  'allows existing-item selection with disableCreateItem through %s',
  async api => {
    const created = jest.fn();
    const reducer = (_state, action) => action.changes;
    render(
      <Combobox
        labelText="Existing selection"
        items={['Red', 'Green']}
        initialSelectedItem="Red"
        disableCreateItem
        onItemCreated={created}
        {...(api === 'native'
          ? { downshift: { combobox: { stateReducer: reducer } } }
          : { stateReducer: reducer })}
      />
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, 'Green');
    expect(
      screen.queryByRole('option', { name: /Create/ })
    ).not.toBeInTheDocument();
    await userEvent.click(
      await screen.findByRole('option', { name: 'Green', exact: true })
    );
    expect(input).toHaveValue('Green');
    expect(created).not.toHaveBeenCalled();
  }
);

it.each(['click', 'Enter'])(
  'preserves an action-specific legacy Create selection veto by %s',
  async activation => {
    const created = jest.fn();
    const seen = [];
    const vetoType =
      activation === 'click'
        ? useCombobox.stateChangeTypes.ItemClick
        : useCombobox.stateChangeTypes.InputKeyDownEnter;
    function Harness() {
      const [items, setItems] = React.useState(['Red']);
      return (
        <Combobox
          labelText="Action veto"
          items={items}
          initialSelectedItem="Red"
          onItemCreated={item => {
            created(item);
            setItems(old => [...old, item]);
          }}
          stateReducer={(state, action) => {
            if (action.type === vetoType) {
              seen.push(action.changes.selectedItem);
              return { ...action.changes, selectedItem: state.selectedItem };
            }
            return action.changes;
          }}
        />
      );
    }
    render(<Harness />);
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, 'Blue');
    if (activation === 'click')
      await userEvent.click(
        await screen.findByRole('option', { name: 'Create "Blue"' })
      );
    else await userEvent.keyboard('{Enter}');
    expect(created).toHaveBeenCalledTimes(1);
    expect(created).toHaveBeenCalledWith('Blue');
    expect(seen).toContain('Blue');
    expect(input).toHaveValue('Red');
  }
);

it.each(['ItemClick', 'InputKeyDownEnter'])(
  'keeps origin callback/type/index under StrictMode for %s',
  async activation => {
    const actions = [];
    const callback = jest.fn();
    render(
      React.createElement(
        React.StrictMode,
        null,
        React.createElement(Combobox, {
          labelText: 'Strict color',
          items: ['Red', 'Black'],
          initialSelectedItem: 'Red',
          onSelectedItemChange: callback,
          stateReducer(state, action) {
            actions.push(action);
            return action.changes;
          },
        })
      )
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, 'Bl');
    const option = await screen.findByRole('option', { name: 'Create "Bl"' });
    if (activation === 'ItemClick') await userEvent.click(option);
    else await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(input).toHaveValue('Bl');
    expect(actions).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          type: useCombobox.stateChangeTypes[activation],
          index: 1,
          changes: expect.objectContaining({ selectedItem: 'Bl' }),
        }),
      ])
    );
    expect(callback).toHaveBeenCalledWith(
      expect.objectContaining({
        type: useCombobox.stateChangeTypes[activation],
        selectedItem: 'Bl',
      })
    );
    await userEvent.clear(input);
    await userEvent.type(input, 'Red');
    await userEvent.click(
      await screen.findByRole('option', { name: 'Red', exact: true })
    );
    expect(input).toHaveValue('Red');
    expect(callback).toHaveBeenLastCalledWith(
      expect.objectContaining({
        type: useCombobox.stateChangeTypes.ItemClick,
        selectedItem: 'Red',
      })
    );
  }
);
it.each(['ItemClick', 'InputKeyDownEnter'])(
  'keeps %s veto with StrictMode and transitioned item owner',
  async activation => {
    const created = jest.fn();
    const actions = [];
    function Harness() {
      const [items, setItems] = React.useState(['Red', 'Black']);
      return React.createElement(Combobox, {
        labelText: 'Transition colors',
        items,
        initialSelectedItem: 'Red',
        onItemCreated(item) {
          created(item);
          React.startTransition(() => setItems(old => [...old, item]));
        },
        stateReducer(state, action) {
          actions.push(action);
          return action.type === useCombobox.stateChangeTypes[activation]
            ? { ...action.changes, selectedItem: state.selectedItem }
            : action.changes;
        },
      });
    }
    render(
      React.createElement(React.StrictMode, null, React.createElement(Harness))
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, 'Bl');
    await screen.findByRole('option', { name: 'Create "Bl"' });
    if (activation === 'ItemClick')
      await userEvent.click(
        screen.getByRole('option', { name: 'Create "Bl"' })
      );
    else await userEvent.keyboard('{ArrowDown}{Enter}');
    expect(created).toHaveBeenCalledTimes(1);
    expect(created).toHaveBeenCalledWith('Bl');
    expect(input).toHaveValue('Red');
    expect(actions).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          type: useCombobox.stateChangeTypes[activation],
          index: 1,
          changes: expect.objectContaining({ selectedItem: 'Bl' }),
        }),
      ])
    );
    await userEvent.clear(input);
    await userEvent.type(input, 'Bl');
    expect(
      await screen.findByRole('option', { name: 'Bl', exact: true })
    ).toBeVisible();
    expect(
      screen.queryByRole('option', { name: /Create/ })
    ).not.toBeInTheDocument();
  }
);

describe.each([false, true])(
  'Escape after an edited query, disableCreateItem=%s',
  disableCreateItem => {
    it.each(['legacy-partial', 'legacy-spread', 'native-coherent'])(
      'restores a retained selection after clearing text, Escape and blur through %s',
      async api => {
        const reducer = (state, action) => {
          if (api === 'native-coherent') {
            return action.changes.selectedItem !== state.selectedItem
              ? {
                  ...action.changes,
                  selectedItem: state.selectedItem,
                  inputValue: state.selectedItem ?? '',
                }
              : action.changes;
          }
          return {
            ...(api === 'legacy-spread' ? action.changes : {}),
            selectedItem: state.selectedItem,
          };
        };
        render(
          <Combobox
            labelText="Escape with retained selection"
            defaultItems={['Red']}
            initialSelectedItem="Red"
            disableCreateItem={disableCreateItem}
            {...(api === 'native-coherent'
              ? { downshift: { combobox: { stateReducer: reducer } } }
              : { stateReducer: reducer })}
          />
        );
        const input = screen.getByRole('combobox');
        await userEvent.clear(input);
        expect(input).toHaveValue('');
        await userEvent.keyboard('{Escape}');
        await userEvent.tab();
        expect(input).toHaveValue('Red');
      }
    );
    it('keeps the agreed Escape clearing behavior when no reducer vetoes selection', async () => {
      const selected = jest.fn();
      render(
        <Combobox
          labelText="Ordinary Escape"
          defaultItems={['Red']}
          initialSelectedItem="Red"
          disableCreateItem={disableCreateItem}
          onSelectedItemChange={selected}
        />
      );
      const input = screen.getByRole('combobox');
      await userEvent.clear(input);
      await userEvent.keyboard('{Escape}');
      await userEvent.tab();
      expect(input).toHaveValue('');
      expect(selected).toHaveBeenCalledWith(
        expect.objectContaining({ selectedItem: null })
      );
    });
  }
);

it.each([false, true])(
  'discards an edited query on Escape when a partial veto retains Red, disabled=%s',
  async disableCreateItem => {
    render(
      <Combobox
        labelText="Discard query"
        defaultItems={['Red']}
        initialSelectedItem="Red"
        disableCreateItem={disableCreateItem}
        stateReducer={state => ({ selectedItem: state.selectedItem })}
      />
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.type(input, 'Blue');
    expect(input).toHaveValue('Blue');
    await userEvent.keyboard('{Escape}');
    expect(input).toHaveValue('Red');
    await userEvent.tab();
    expect(input).toHaveValue('Red');
  }
);

it.each(['legacy', 'native'])(
  'preserves explicit Escape input text from a %s reducer',
  async api => {
    const escapeType =
      api === 'native'
        ? upstreamCombobox.stateChangeTypes.InputKeyDownEscape
        : useCombobox.stateChangeTypes.InputKeyDownEscape;
    const reducer = (state, action) =>
      action.type === escapeType
        ? {
            ...action.changes,
            selectedItem: state.selectedItem,
            inputValue: 'Custom text',
          }
        : action.changes;
    render(
      <Combobox
        labelText="Custom Escape"
        defaultItems={['Red']}
        initialSelectedItem="Red"
        {...(api === 'native'
          ? { downshift: { combobox: { stateReducer: reducer } } }
          : { stateReducer: reducer })}
      />
    );
    const input = screen.getByRole('combobox');
    await userEvent.clear(input);
    await userEvent.keyboard('{Escape}');
    await userEvent.tab();
    expect(input).toHaveValue('Custom text');
  }
);

describe.each([false, true])(
  'whole-query replacement after disabled options, multi=%s',
  isMulti => {
    it.each([
      [false, false],
      [false, true],
      [true, false],
      [true, true],
    ])(
      'highlights the enabled result before Enter, native=%s create=%s',
      async (native, create) => {
        const created = jest.fn();
        const submitted = jest.fn(event => event.preventDefault());
        const target = create ? 'Amber' : 'Blue';
        function Harness() {
          const [items, setItems] = React.useState([
            { label: 'Red', value: 'red', disabled: true },
            { label: 'Green', value: 'green', disabled: true },
            ...(!create ? [{ label: 'Blue', value: 'blue' }] : []),
          ]);
          return (
            <form onSubmit={submitted}>
              <Combobox
                labelText="Filtered disabled options"
                isMulti={isMulti}
                items={items}
                disableCreateItem={!create}
                newItemTransform={item => ({
                  label: item.value,
                  value: item.value.toLowerCase(),
                })}
                onItemCreated={item => {
                  created(item);
                  setItems(old => [...old, item]);
                }}
                {...(native ? { downshift: { combobox: {} } } : {})}
              />
              <button type="submit">Submit filter form</button>
            </form>
          );
        }
        render(<Harness />);
        const input = screen.getByRole('combobox');
        act(() => input.focus());
        fireEvent.change(input, { target: { value: target } });
        const option = await screen.findByRole('option', {
          name: create ? 'Create "Amber"' : 'Blue',
          exact: true,
        });
        expect(option).toHaveAttribute('aria-disabled', 'false');
        expect(option).toHaveAttribute('data-highlighted', 'true');
        await userEvent.keyboard('{Enter}');
        expect(submitted).not.toHaveBeenCalled();
        if (isMulti)
          expect(
            screen.getByRole('button', { name: 'clear item ' + target })
          ).toBeInTheDocument();
        else expect(input).toHaveValue(target);
        if (create) {
          expect(created).toHaveBeenCalledTimes(1);
          expect(created).toHaveBeenCalledWith({
            label: 'Amber',
            value: 'amber',
          });
        } else expect(created).not.toHaveBeenCalled();
      }
    );
  }
);

it.each([false, true])(
  'keeps the native reducer final when default filtering requests a highlight, multi=%s',
  async isMulti => {
    const submitted = jest.fn(event => event.preventDefault());
    const reducer = jest.fn((_state, action) => ({
      ...action.changes,
      highlightedIndex: -1,
    }));
    render(
      <form onSubmit={submitted}>
        <Combobox
          labelText="Native filter veto"
          isMulti={isMulti}
          items={[
            { label: 'Red', value: 'red', disabled: true },
            { label: 'Blue', value: 'blue' },
          ]}
          disableCreateItem
          downshift={{ combobox: { stateReducer: reducer } }}
        />
        <button type="submit">Submit native filter</button>
      </form>
    );
    const input = screen.getByRole('combobox');
    act(() => input.focus());
    fireEvent.change(input, { target: { value: 'Blue' } });
    const option = await screen.findByRole('option', {
      name: 'Blue',
      exact: true,
    });
    await waitFor(() =>
      expect(reducer).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          type: upstreamCombobox.stateChangeTypes.FunctionSetHighlightedIndex,
          changes: expect.objectContaining({ highlightedIndex: 0 }),
          props: expect.objectContaining({
            items: [expect.objectContaining({ label: 'Blue' })],
          }),
        })
      )
    );
    expect(option).toHaveAttribute('data-highlighted', 'false');
    await userEvent.keyboard('{Enter}');
    expect(submitted).toHaveBeenCalledTimes(1);
  }
);

it.each([false, true])(
  'does not invent an active option for an empty filter result, multi=%s',
  async isMulti => {
    const submitted = jest.fn(event => event.preventDefault());
    const created = jest.fn();
    render(
      <form onSubmit={submitted}>
        <Combobox
          labelText="Empty filtered result"
          isMulti={isMulti}
          items={['Red']}
          disableCreateItem
          onItemCreated={created}
        />
        <button type="submit">Submit empty filter</button>
      </form>
    );
    const input = screen.getByRole('combobox');
    act(() => input.focus());
    fireEvent.change(input, { target: { value: 'Missing' } });
    await userEvent.keyboard('{Enter}');
    expect(submitted).toHaveBeenCalledTimes(1);
    expect(created).not.toHaveBeenCalled();
  }
);

it.each([false, true])(
  'leaves the legacy custom filter owner in control of highlight, multi=%s',
  async isMulti => {
    const submitted = jest.fn(event => event.preventDefault());
    const blue = { label: 'Blue', value: 'blue' };
    render(
      <form onSubmit={submitted}>
        <Combobox
          labelText="Custom filtered result"
          isMulti={isMulti}
          items={[{ label: 'Red', value: 'red', disabled: true }, blue]}
          disableCreateItem
          onInputValueChange={(_changes, updateInputItems) =>
            updateInputItems([blue])
          }
        />
        <button type="submit">Submit custom filter</button>
      </form>
    );
    const input = screen.getByRole('combobox');
    act(() => input.focus());
    fireEvent.change(input, { target: { value: 'Blue' } });
    const option = await screen.findByRole('option', {
      name: 'Blue',
      exact: true,
    });
    expect(option).toHaveAttribute('data-highlighted', 'false');
    await userEvent.keyboard('{Enter}');
    expect(submitted).toHaveBeenCalledTimes(1);
    await userEvent.keyboard('{ArrowDown}{Enter}');
    if (isMulti)
      expect(
        screen.getByRole('button', { name: 'clear item Blue' })
      ).toBeInTheDocument();
    else expect(input).toHaveValue('Blue');
  }
);

describe.each([false, true])(
  'opening past disabled edges, multi=%s',
  isMulti => {
    it.each([
      [false, 'ArrowDown'],
      [true, 'ArrowDown'],
      [false, 'ArrowUp'],
      [true, 'ArrowUp'],
    ])(
      'highlights an available option before Enter, native=%s key=%s',
      async (native, key) => {
        const submitted = jest.fn(event => event.preventDefault());
        const target = key === 'ArrowDown' ? 'Blue' : 'Yellow';
        render(
          <form onSubmit={submitted}>
            <Combobox
              labelText="Open disabled edges"
              isMulti={isMulti}
              disableCreateItem
              defaultItems={[
                { label: 'Red', value: 'red', disabled: true },
                { label: 'Blue', value: 'blue' },
                { label: 'Yellow', value: 'yellow' },
                { label: 'Green', value: 'green', disabled: true },
              ]}
              {...(native ? { downshift: { combobox: {} } } : {})}
            />
            <button type="submit">Submit opening form</button>
          </form>
        );
        const input = screen.getByRole('combobox');
        act(() => input.focus());
        await userEvent.keyboard(`{${key}}`);
        expect(
          screen.getByRole('option', { name: target, exact: true })
        ).toHaveAttribute('data-highlighted', 'true');
        await userEvent.keyboard('{Enter}');
        expect(submitted).not.toHaveBeenCalled();
        if (isMulti)
          expect(
            screen.getByRole('button', { name: 'clear item ' + target })
          ).toBeInTheDocument();
        else expect(input).toHaveValue(target);
      }
    );
  }
);

it.each([
  ['pointer', {}, 'click'],
  ['Option+Down', {}, 'option-down'],
  ['default index', { defaultHighlightedIndex: -1 }, 'ArrowDown'],
  ['initial index', { initialHighlightedIndex: -1 }, 'ArrowUp'],
  ['controlled index', { highlightedIndex: -1 }, 'ArrowDown'],
  [
    'native reducer',
    {
      stateReducer: (_state, action) => ({
        ...action.changes,
        highlightedIndex: -1,
      }),
    },
    'ArrowDown',
  ],
])(
  'preserves intentional no highlight on opening: %s',
  async (_name, options, opening) => {
    render(
      <Combobox
        labelText="Opening policy"
        disableCreateItem
        defaultItems={[
          { label: 'Red', value: 'red', disabled: true },
          { label: 'Blue', value: 'blue' },
          { label: 'Green', value: 'green', disabled: true },
        ]}
        {...(options.stateReducer
          ? { downshift: { combobox: options } }
          : options)}
      />
    );
    const input = screen.getByRole('combobox');
    if (opening === 'click') await userEvent.click(input);
    else {
      act(() => input.focus());
      await userEvent.keyboard(
        opening === 'option-down' ? '{Alt>}{ArrowDown}{/Alt}' : `{${opening}}`
      );
    }
    expect(screen.getByRole('listbox')).toBeVisible();
    expect(
      screen
        .getAllByRole('option')
        .every(option => option.getAttribute('data-highlighted') !== 'true')
    ).toBe(true);
  }
);

it('keeps opening selection when a selected item exists', async () => {
  const items = [
    { label: 'Red', value: 'red', disabled: true },
    { label: 'Blue', value: 'blue' },
  ];
  render(
    <Combobox
      labelText="Selected opening"
      disableCreateItem
      defaultItems={items}
      initialSelectedItem={items[1]}
    />
  );
  act(() => screen.getByRole('combobox').focus());
  await userEvent.keyboard('{ArrowDown}');
  expect(screen.getByRole('option', { name: /Blue/ })).toHaveAttribute(
    'data-highlighted',
    'true'
  );
});

it('keeps no active option when every item is disabled on keyboard opening', async () => {
  const submitted = jest.fn(event => event.preventDefault());
  render(
    <form onSubmit={submitted}>
      <Combobox
        labelText="All disabled opening"
        disableCreateItem
        defaultItems={[
          { label: 'Red', value: 'red', disabled: true },
          { label: 'Green', value: 'green', disabled: true },
        ]}
      />
      <button type="submit">Submit</button>
    </form>
  );
  act(() => screen.getByRole('combobox').focus());
  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect(submitted).toHaveBeenCalledTimes(1);
});

describe.each([
  ['Select', Select],
  ['Combobox', Combobox],
])('duplicate selection removal identity in %s', (_name, Component) => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it.each(['primitive', 'keyed', 'value'])(
    'announces only actual removal of a retained %s occurrence',
    shape => {
      const red =
        shape === 'primitive'
          ? 'Red'
          : shape === 'keyed'
            ? { id: 1, name: 'Red' }
            : { value: 1, label: 'Red' };
      const blue =
        shape === 'primitive'
          ? 'Blue'
          : shape === 'keyed'
            ? { id: 2, name: 'Blue' }
            : { value: 2, label: 'Blue' };
      const props = {
        isMulti: true,
        labelText: 'Duplicate colors',
        items: [red, blue],
        ...(shape === 'keyed'
          ? {
              itemToKey: item => item?.id,
              itemToString: item => item?.name ?? '',
            }
          : {}),
      };
      const { rerender } = render(
        <Component {...props} selectedItems={[red, red]} />
      );
      expect(screen.getAllByText('Red', { selector: 'button' })).toHaveLength(
        2
      );
      fireEvent.focus(screen.getAllByText('Red', { selector: 'button' })[0]);
      act(() => jest.advanceTimersByTime(250));
      expect(document.body).not.toHaveTextContent('has been removed');
      expect(screen.getAllByText('Red', { selector: 'button' })).toHaveLength(
        2
      );

      rerender(<Component {...props} selectedItems={[red, red, blue]} />);
      act(() => jest.advanceTimersByTime(250));
      expect(document.body).not.toHaveTextContent('has been removed');
      expect(
        screen.getByText('Blue', { selector: 'button' })
      ).toBeInTheDocument();

      rerender(<Component {...props} selectedItems={[red, blue]} />);
      act(() => jest.advanceTimersByTime(250));
      expect(document.getElementById('a11y-status-message')).toHaveTextContent(
        /^Red has been removed$/
      );
      expect(screen.getAllByText('Red', { selector: 'button' })).toHaveLength(
        1
      );
      expect(
        screen.getByText('Blue', { selector: 'button' })
      ).toBeInTheDocument();
    }
  );
});

describe.each([
  ['Select', Select],
  ['Combobox', Combobox],
])('mixed selection removal identity in %s', (_name, Component) => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it.each([false, true])(
    'matches a relabeled value before a cross-shape label, reversed=%s',
    reversed => {
      const custom = { id: 'custom', label: 'Old' };
      const standard = { value: 'standard', label: 'New' };
      const before = reversed ? [standard, custom] : [custom, standard];
      const after = [{ value: 'standard', label: 'Old' }];
      const items = [...before, ...after];
      const { rerender } = render(
        <Component
          isMulti
          labelText="Mixed colors"
          items={items}
          selectedItems={before}
        />
      );
      rerender(
        <Component
          isMulti
          labelText="Mixed colors"
          items={items}
          selectedItems={after}
        />
      );
      act(() => jest.advanceTimersByTime(250));
      expect(document.getElementById('a11y-status-message')).toHaveTextContent(
        /^Old has been removed$/
      );
      expect(screen.getAllByText('Old', { selector: 'button' })).toHaveLength(
        1
      );
      expect(
        screen.queryByText('New', { selector: 'button' })
      ).not.toBeInTheDocument();
    }
  );

  it('gives itemToKey priority over shared values and changed labels', () => {
    const before = [
      { id: 1, value: 'shared', label: 'Old' },
      { id: 2, value: 'shared', label: 'New' },
    ];
    const after = [{ id: 1, value: 'shared', label: 'New' }];
    const items = [...before, ...after];
    const itemToKey = item => item?.id;
    const { rerender } = render(
      <Component
        isMulti
        labelText="Keyed colors"
        itemToKey={itemToKey}
        items={items}
        selectedItems={before}
      />
    );
    rerender(
      <Component
        isMulti
        labelText="Keyed colors"
        itemToKey={itemToKey}
        items={items}
        selectedItems={after}
      />
    );
    act(() => jest.advanceTimersByTime(250));
    expect(document.getElementById('a11y-status-message')).toHaveTextContent(
      /^New has been removed$/
    );
    expect(screen.getAllByText('New', { selector: 'button' })).toHaveLength(1);
  });
});
