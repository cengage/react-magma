import React from 'react';

import { act, render, waitFor } from '@testing-library/react';

import { axe } from '../../../axe-helper';
import { defaultI18n } from '../../i18n/default';
import { magma } from '../../theme/magma';
import { Modal } from '../Modal';

import { Select as MultiSelect } from '.';
import userEvent from '@testing-library/user-event';

describe('MultiSelect', () => {
  const items = ['Red', 'Blue', 'Green'];
  const labelText = 'Label';

  beforeAll(() => {
    window.addEventListener('submit', e => {
      e.preventDefault();
    });
  });

  it('should render a multi-select with items', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    await userEvent.click(renderedSelect);

    expect(getByText(items[0])).toBeInTheDocument();
  });

  it('should reference the listbox from the combobox with aria-controls', async () => {
    const { getByRole, getByTestId } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const combobox = getByTestId('selectTriggerButton');

    expect(combobox).toHaveAttribute('role', 'combobox');
    expect(combobox).toHaveAttribute(
      'aria-controls',
      getByRole('listbox', { hidden: true }).id
    );

    await userEvent.click(combobox);

    expect(combobox).toHaveAttribute('aria-controls', getByRole('listbox').id);
  });

  it('should label the combobox by the label only, without the placeholder or selected items', () => {
    const { container, getByTestId } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={[items[0]]}
      />
    );

    const combobox = getByTestId('selectTriggerButton');
    const label = container.querySelector('label');

    expect(label.id).toBeTruthy();
    expect(combobox).toHaveAttribute('aria-labelledby', label.id);
    expect(combobox.getAttribute('aria-labelledby')).not.toContain(combobox.id);
  });

  it('Does not violate accessibility standards when open', async () => {
    const { container, getByTestId } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    await userEvent.click(getByTestId('selectTriggerButton'));

    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  it('should use inverse primary badge colors for selected items', () => {
    const { getByText } = render(
      <MultiSelect
        isInverse
        isMulti
        initialSelectedItems={[items[0]]}
        labelText={labelText}
        items={items}
      />
    );

    const selectedItemButton = getByText(items[0]).closest('button');

    expect(selectedItemButton).toHaveStyleRule(
      'background',
      magma.colors.brand.skyBlue
    );
    expect(selectedItemButton).toHaveStyleRule(
      'color',
      magma.colors.brand.navy
    );
  });

  it('should render a select with a passed in placeholder', async () => {
    const placeholder = 'Test';

    const { getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        placeholder={placeholder}
      />
    );

    await waitFor(() => {
      expect(getByText(placeholder)).toBeInTheDocument();
    });
  });

  it('should render a select with the default i18n placeholder', async () => {
    const { getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    await waitFor(() => {
      expect(
        getByText(defaultI18n.multiSelect.placeholder)
      ).toBeInTheDocument();
    });
  });

  it('should accept items in the default object format', async () => {
    const items = [
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];
    const { getByLabelText, getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    await userEvent.click(renderedSelect);

    expect(getByText(items[0].label)).toBeInTheDocument();
  });

  describe('items with duplicate labels', () => {
    const duplicateLabelItems = [
      { label: 'Red', value: 'red' },
      { label: 'Red', value: 'green' },
      { label: 'Blue', value: 'blue' },
    ];

    it('should only hide the selected item from the list, not every item with the same label', async () => {
      const { getByLabelText, getAllByRole } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={duplicateLabelItems}
          initialSelectedItems={[{ label: 'Red', value: 'red' }]}
        />
      );

      await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

      expect(getAllByRole('option').map(option => option.textContent)).toEqual([
        'Red',
        'Blue',
      ]);
    });

    it('should allow selecting every item that shares the same label', async () => {
      const onSelectedItemsChange = jest.fn();
      const { getByLabelText, getAllByRole, getAllByText } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={duplicateLabelItems}
          onSelectedItemsChange={onSelectedItemsChange}
        />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      await userEvent.click(renderedSelect);
      await userEvent.click(getAllByRole('option')[0]);
      await userEvent.click(renderedSelect);
      await userEvent.click(getAllByRole('option')[0]);

      expect(getAllByText('Red', { selector: 'button' })).toHaveLength(2);
      expect(onSelectedItemsChange).toHaveBeenLastCalledWith(
        expect.objectContaining({
          selectedItems: [duplicateLabelItems[0], duplicateLabelItems[1]],
        })
      );

      await userEvent.click(renderedSelect);

      expect(getAllByRole('option').map(option => option.textContent)).toEqual([
        'Blue',
      ]);
    });

    it('should keep preselected items that share a label with another item', () => {
      const { getAllByText } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={duplicateLabelItems}
          initialSelectedItems={[
            { label: 'Red', value: 'red' },
            { label: 'Red', value: 'green' },
          ]}
        />
      );

      expect(getAllByText('Red', { selector: 'button' })).toHaveLength(2);
    });

    it('should keep a selected item whose value is not strictly equal to the matching item value', async () => {
      const { getByLabelText, getAllByRole, getByText } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={[
            { label: 'Red', value: 1 },
            { label: 'Blue', value: { id: 2 } },
            { label: 'Green', value: 3 },
          ]}
          initialSelectedItems={[
            { label: 'Red', value: '1' },
            { label: 'Blue', value: { id: 2 } },
          ]}
        />
      );

      expect(getByText('Red', { selector: 'button' })).toBeInTheDocument();
      expect(getByText('Blue', { selector: 'button' })).toBeInTheDocument();

      await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

      expect(getAllByRole('option').map(option => option.textContent)).toEqual([
        'Green',
      ]);
    });
  });

  it('should accept items in a custom item format', async () => {
    function itemToString(item) {
      return item ? item.representation : '';
    }

    const items = [
      {
        id: 1,
        actual: 'red',
        representation: 'Red',
      },
      {
        id: 2,
        actual: 'blue',
        representation: 'Blue',
      },
      {
        id: 3,
        actual: 'green',
        representation: 'Green',
      },
    ];

    const { getByLabelText, getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        itemToString={itemToString}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    await userEvent.click(renderedSelect);

    expect(getByText(items[0].representation)).toBeInTheDocument();
  });

  it('should render an items list with the default max height', async () => {
    const { container, getByLabelText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);

    expect(container.querySelector('ul')).toHaveStyleRule(
      'max-height',
      magma.select.menu.maxHeight
    );
  });

  it('should render an items list with the passed in max height as a string', async () => {
    const maxHeight = '100px';
    const { container, getByLabelText } = render(
      <MultiSelect
        isMulti
        itemListMaxHeight={maxHeight}
        labelText={labelText}
        items={items}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);

    expect(container.querySelector('ul')).toHaveStyleRule(
      'max-height',
      maxHeight
    );
  });

  it('Should have a defined width for label when labelPosition is "left"', async () => {
    const { getByText } = render(
      <MultiSelect
        isMulti
        items={items}
        labelPosition="left"
        labelText={labelText}
        labelWidth={20}
      />
    );

    await waitFor(() => {
      expect(getByText(labelText)).toHaveStyle('flex-basis: 20%');
    });
  });

  it('should render an items list with the passed in max height as a number', async () => {
    const maxHeight = 50;
    const { container, getByLabelText } = render(
      <MultiSelect
        isMulti
        itemListMaxHeight={maxHeight}
        labelText={labelText}
        items={items}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);

    expect(container.querySelector('ul')).toHaveStyleRule(
      'max-height',
      `${maxHeight}px`
    );
  });

  it('should render custom item component', async () => {
    const items = [
      { id: '0', label: 'Red', value: 'red' },
      { id: '1', label: 'Blue', value: 'blue' },
      { id: '2', label: 'Green', value: 'green' },
    ];
    const CustomItem = props => {
      const { itemRef, item, itemString } = props;

      return (
        <li data-testid={item.id} ref={itemRef}>
          {itemString}
        </li>
      );
    };
    const { getByLabelText, getByText, getByTestId } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        components={{ Item: CustomItem }}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);

    expect(getByText(items[0].label)).toBeInTheDocument();
    expect(getByTestId(items[0].id)).toBeInTheDocument();
  });

  it('should not select an item when typing and select is closed', async () => {
    const { getByLabelText, queryByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedSelect.focus();
    });

    await userEvent.keyboard('r');

    expect(
      queryByText(items[0], { selector: 'button' })
    ).not.toBeInTheDocument();
  });

  it('should allow for selection of multiple items', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
    await userEvent.click(getByText(items[0]));
    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
    await userEvent.click(getByText(items[1]));

    expect(getByText(items[0], { selector: 'button' }).textContent).toEqual(
      items[0]
    );
    expect(getByText(items[1], { selector: 'button' }).textContent).toEqual(
      items[1]
    );
  });

  it('should allow for the removal of a selected item', async () => {
    const { getByLabelText, getByText, queryByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
    await userEvent.click(getByText(items[0]));
    await userEvent.click(getByText(items[0], { selector: 'button' }));

    expect(
      queryByText(items[0], { selector: 'button' })
    ).not.toBeInTheDocument();
  });

  it('should render disabled items preselected via initialSelectedItems', async () => {
    const disabledItems = [
      { label: 'Red', value: 'red', disabled: true },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];

    const { getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={disabledItems}
        initialSelectedItems={[disabledItems[0]]}
      />
    );

    expect(getByText('Red', { selector: 'button' })).toBeInTheDocument();
  });

  it('should allow removing a disabled preselected item', async () => {
    const disabledItems = [
      { label: 'Red', value: 'red', disabled: true },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];

    const { getByText, queryByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={disabledItems}
        initialSelectedItems={[disabledItems[0]]}
      />
    );

    await userEvent.click(getByText('Red', { selector: 'button' }));

    await waitFor(() => {
      expect(
        queryByText('Red', { selector: 'button' })
      ).not.toBeInTheDocument();
    });
  });

  it('should announce the removal of a selected item', async () => {
    const { getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={['Red']}
        isClearable
      />
    );

    await userEvent.click(getByText('Red', { selector: 'button' }));

    await waitFor(() => {
      expect(getByText('Red has been removed')).toBeInTheDocument();
    });
  });

  it('should announce clearing multiple selected items', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={['Red', 'Blue']}
        isClearable
      />
    );

    await userEvent.click(getByLabelText(/reset selection/i));

    expect(
      getByText('Label has been cleared. Red, Blue were removed')
    ).toBeInTheDocument();
  });

  it('should announce clearing single selected item', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={['Red']}
        isClearable
      />
    );

    await userEvent.click(getByLabelText(/reset selection/i));

    expect(getByText('Label has been cleared')).toBeInTheDocument();
  });

  it('should allow for the removal of selected items with the keyboard', async () => {
    const selectedItems = ['Red', 'Blue', 'Green'];
    const { getByLabelText, getByText, queryByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={selectedItems}
      />
    );

    const renderedMultiSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedMultiSelect.focus();
    });

    await userEvent.keyboard('{Backspace}');

    expect(
      queryByText(items[2], { selector: 'button' })
    ).not.toBeInTheDocument();

    const selectedItem1 = getByText(items[1]);

    act(() => {
      selectedItem1.focus();
    });

    await userEvent.keyboard('{Backspace}');

    expect(
      queryByText(items[1], { selector: 'button' })
    ).not.toBeInTheDocument();

    const selectedItem2 = getByText(items[0]);

    act(() => {
      selectedItem2.focus();
    });

    await userEvent.keyboard('{Delete}');

    expect(
      queryByText(items[0], { selector: 'button' })
    ).not.toBeInTheDocument();
  });

  it('should change the focused selected item using arrow keys', async () => {
    const selectedItems = ['Red', 'Blue', 'Green'];
    const { getByLabelText, getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={selectedItems}
      />
    );

    const renderedMultiSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedMultiSelect.focus();
    });

    await userEvent.keyboard('{ArrowLeft}');

    expect(document.activeElement).toEqual(getByText(items[2]));

    await userEvent.keyboard('{ArrowLeft}');

    expect(document.activeElement).toEqual(getByText(items[1]));

    await userEvent.keyboard('{ArrowRight}');

    expect(document.activeElement).toEqual(getByText(items[2]));

    await userEvent.keyboard('{ArrowRight}');

    expect(document.activeElement).toEqual(renderedMultiSelect);
  });

  it('should allow for a controlled multi-select', async () => {
    let selectedItems = ['Red', 'Blue'];
    const { getByLabelText, getByText, queryByText, rerender } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        selectedItems={selectedItems}
        onSelectedItemsChange={changes =>
          (selectedItems = changes.selectedItems)
        }
        onRemoveSelectedItem={removedItem =>
          (selectedItems = selectedItems.filter(item => item !== removedItem))
        }
      />
    );

    expect(getByText(items[0], { selector: 'button' })).toBeInTheDocument();
    expect(getByText(items[1], { selector: 'button' })).toBeInTheDocument();

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
    await userEvent.click(getByText(items[2]));

    expect(selectedItems).toEqual(items);

    rerender(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        selectedItems={selectedItems}
        onSelectedItemsChange={changes =>
          (selectedItems = changes.selectedItems)
        }
        onRemoveSelectedItem={removedItem =>
          (selectedItems = selectedItems.filter(item => item !== removedItem))
        }
      />
    );

    expect(getByText(items[2], { selector: 'button' })).toBeInTheDocument();

    await userEvent.click(getByText(items[0], { selector: 'button' }));

    const [, ...restOfItems] = items;

    expect(selectedItems).toEqual(restOfItems);

    rerender(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        selectedItems={selectedItems}
        onSelectedItemsChange={changes =>
          (selectedItems = changes.selectedItems)
        }
        onRemoveSelectedItem={removedItem =>
          (selectedItems = selectedItems.filter(item => item !== removedItem))
        }
      />
    );

    expect(
      queryByText(items[0], { selector: 'button' })
    ).not.toBeInTheDocument();
  });

  it('should have an initial selected items', async () => {
    const { getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={items}
      />
    );

    await waitFor(() => {
      expect(getByText(items[0], { selector: 'button' })).toBeInTheDocument();
      expect(getByText(items[1], { selector: 'button' })).toBeInTheDocument();
      expect(getByText(items[2], { selector: 'button' })).toBeInTheDocument();
    });
  });

  it('should disable the multi-select', async () => {
    const { getByLabelText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} disabled />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await waitFor(() => {
      expect(renderedSelect).toHaveAttribute('disabled');
      expect(renderedSelect).toHaveAttribute('aria-disabled', 'true');
    });
  });

  it('should keep the selection when disabled while open', async () => {
    const onSelectedItemsChange = jest.fn();
    const props = {
      isMulti: true,
      labelText,
      items,
      initialSelectedItems: [items[0]],
      onSelectedItemsChange,
    };
    const { getByLabelText, getByText, rerender } = render(
      <MultiSelect {...props} />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

    expect(getByText(items[1])).toBeVisible();

    rerender(<MultiSelect {...props} disabled />);

    await userEvent.click(getByText(items[1]));

    expect(getByText(items[0], { selector: 'button' })).toBeInTheDocument();
    expect(getByText(items[1])).toHaveAttribute('aria-disabled', 'true');
    expect(onSelectedItemsChange).not.toHaveBeenCalled();

    rerender(<MultiSelect {...props} />);

    await userEvent.click(getByText(items[1]));

    expect(getByText(items[1], { selector: 'button' })).toBeInTheDocument();
    expect(onSelectedItemsChange).toHaveBeenCalledTimes(1);
  });

  it.each(['{Enter}', ' '])(
    'should keep the selection when disabled while open and pressing %s',
    async key => {
      const onSelectedItemsChange = jest.fn();
      const props = {
        isMulti: true,
        labelText,
        items,
        initialSelectedItems: [items[0]],
        onSelectedItemsChange,
      };
      const { getByLabelText, getByText, queryByText, rerender } = render(
        <MultiSelect {...props} />
      );

      await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
      await userEvent.keyboard('{End}');

      expect(getByText(items[2])).toHaveAttribute('data-highlighted', 'true');

      rerender(<MultiSelect {...props} disabled />);

      await userEvent.keyboard(key);

      expect(getByText(items[0], { selector: 'button' })).toBeInTheDocument();
      expect(
        queryByText(items[2], { selector: 'button' })
      ).not.toBeInTheDocument();
      expect(onSelectedItemsChange).not.toHaveBeenCalled();
    }
  );

  it('should keep disabled selected items when the clear indicator is clicked', async () => {
    const onSelectedItemsChange = jest.fn();
    const props = {
      isMulti: true,
      labelText,
      items,
      initialSelectedItems: [items[0]],
      isClearable: true,
      onSelectedItemsChange,
    };
    const { getByTestId, getByText, queryByText, rerender } = render(
      <MultiSelect {...props} disabled />
    );

    expect(getByTestId('clearIndicator')).toBeDisabled();

    await userEvent.click(getByTestId('clearIndicator'));

    expect(getByText(items[0], { selector: 'button' })).toBeInTheDocument();
    expect(onSelectedItemsChange).not.toHaveBeenCalled();

    rerender(<MultiSelect {...props} />);

    await userEvent.click(getByTestId('clearIndicator'));

    expect(
      queryByText(items[0], { selector: 'button' })
    ).not.toBeInTheDocument();
    expect(onSelectedItemsChange).toHaveBeenCalledTimes(1);
  });

  it('should prevent a custom clear indicator from changing the disabled selection', async () => {
    const onSelectedItemsChange = jest.fn();
    const { getByRole, getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={[items[0]]}
        disabled
        isClearable
        onSelectedItemsChange={onSelectedItemsChange}
        components={{
          ClearIndicator: ({ onClick }) => (
            <button type="button" onClick={onClick}>
              Clear selection
            </button>
          ),
        }}
      />
    );

    await userEvent.click(getByRole('button', { name: 'Clear selection' }));

    expect(getByText(items[0], { selector: 'button' })).toBeInTheDocument();
    expect(onSelectedItemsChange).not.toHaveBeenCalled();
  });

  it('should allow controlled selection updates while disabled', () => {
    const props = { isMulti: true, labelText, items, disabled: true };
    const { getByText, queryByText, rerender } = render(
      <MultiSelect {...props} selectedItems={[items[0]]} />
    );

    rerender(<MultiSelect {...props} selectedItems={[items[1]]} />);

    expect(getByText(items[1], { selector: 'button' })).toBeInTheDocument();
    expect(
      queryByText(items[0], { selector: 'button' })
    ).not.toBeInTheDocument();
  });

  it('should keep enabled options selectable during a suspended disabled transition', async () => {
    const onSelectedItemsChange = jest.fn();
    const pending = new Promise(() => {});
    let suspendedRenders = 0;
    let disable;

    function SuspendedContent({ disabled }) {
      if (disabled) {
        suspendedRenders += 1;
        throw pending;
      }

      return null;
    }

    function Example() {
      const [disabled, setDisabled] = React.useState(false);

      disable = () => React.startTransition(() => setDisabled(true));

      return (
        <React.Suspense fallback={<div>Loading</div>}>
          <MultiSelect
            isMulti
            labelText={labelText}
            items={items}
            initialSelectedItems={[items[0]]}
            disabled={disabled}
            onSelectedItemsChange={onSelectedItemsChange}
          />
          <SuspendedContent disabled={disabled} />
        </React.Suspense>
      );
    }

    const { getByLabelText, getByText, queryByText } = render(<Example />);
    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);
    await act(async () => disable());

    expect(suspendedRenders).toBeGreaterThan(0);
    expect(queryByText('Loading')).not.toBeInTheDocument();
    expect(renderedSelect).not.toHaveAttribute('aria-disabled', 'true');

    await userEvent.click(getByText(items[1]));

    expect(getByText(items[1], { selector: 'button' })).toBeInTheDocument();
    expect(onSelectedItemsChange).toHaveBeenCalledTimes(1);
  });

  it('should disable selected items in the disabled multi-select and disabled items should not be removable', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={items}
        disabled
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toHaveAttribute('disabled');

    expect(getByText(items[0], { selector: 'button' })).toBeInTheDocument();
    expect(getByText(items[0], { selector: 'button' })).toBeDisabled();
    expect(getByText(items[0], { selector: 'button' })).toHaveAttribute(
      'disabled'
    );
    expect(getByText(items[1], { selector: 'button' })).toBeInTheDocument();
    expect(getByText(items[1], { selector: 'button' })).toBeDisabled();
    expect(getByText(items[1], { selector: 'button' })).toHaveAttribute(
      'disabled'
    );
    expect(getByText(items[2], { selector: 'button' })).toBeInTheDocument();
    expect(getByText(items[2], { selector: 'button' })).toBeDisabled();
    expect(getByText(items[2], { selector: 'button' })).toHaveAttribute(
      'disabled'
    );

    const selectedItem = getByText(items[0], { selector: 'button' });
    await userEvent.click(selectedItem);

    expect(selectedItem).toBeInTheDocument();
  });

  it('should open select when clicking the enter key', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedSelect.focus();
    });

    await userEvent.keyboard('{Enter}');

    expect(getByText(items[0])).toBeInTheDocument();
  });

  it('should open select when clicking the spacebar', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedSelect.focus();
    });

    await userEvent.keyboard(' ');

    expect(getByText(items[0])).toBeInTheDocument();
  });

  it('should close the menu when escape key is pressed, and retain the active modal', async () => {
    const { getByLabelText, getByText, getByTestId, queryByText } = render(
      <Modal testId="modal" isOpen>
        <MultiSelect isMulti labelText={labelText} items={items} />
      </Modal>
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedSelect.focus();
    });

    await userEvent.keyboard(' ');

    expect(getByText(items[0])).toBeInTheDocument();

    await userEvent.keyboard('{Escape}');

    expect(queryByText(items[0], { selector: 'Red' })).not.toBeInTheDocument();
    expect(getByTestId('modal')).toBeInTheDocument();
  });

  it('should not open select when clicking another key other than the enter or spacebar', async () => {
    const { getByLabelText, queryByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedSelect.focus();
    });

    await userEvent.keyboard('a');

    expect(queryByText(items[0])).not.toBeInTheDocument();
  });

  it('should show an error message', async () => {
    const errorMessage = 'This is an error';

    const { getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        errorMessage={errorMessage}
      />
    );

    await waitFor(() => {
      expect(getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('should show an helper message', async () => {
    const helperMessage = 'This is an error';

    const { getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        helperMessage={helperMessage}
      />
    );

    await waitFor(() => {
      expect(getByText(helperMessage)).toBeInTheDocument();
    });
  });

  it('should handle disabled items', async () => {
    const items = [
      { label: 'Red', value: 'red', disabled: true },
      { label: 'Blue', value: 'blue', disabled: false },
      { label: 'Green', value: 'green' },
    ];

    const { getByLabelText, getByText } = render(
      <MultiSelect labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);

    expect(getByText('Red')).toHaveAttribute('aria-disabled', 'true');
    expect(getByText('Blue')).toHaveAttribute('aria-disabled', 'false');
    expect(getByText('Green')).toHaveAttribute('aria-disabled', 'false');
  });

  it('should loop to the first item and last item when down arrow and up arrow is pressed', async () => {
    const { getByLabelText, getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);
    expect(getByText('Red')).toHaveAttribute('data-highlighted', 'true');

    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Blue')).toHaveAttribute('data-highlighted', 'true');

    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Green')).toHaveAttribute('data-highlighted', 'true');

    // Looping back to the first item
    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Red')).toHaveAttribute('data-highlighted', 'true');

    // Looping back to the last item
    await userEvent.keyboard('{ArrowUp}');
    expect(getByText('Green')).toHaveAttribute('data-highlighted', 'true');
  });

  it('should skip disabled items and navigate to the next active item', async () => {
    const customItems = [
      {
        label: 'Red',
        value: 'red',
        disabled: false,
      },
      {
        label: 'Blue',
        value: 'blue',
        disabled: true,
      },
      {
        label: 'Green',
        value: 'green',
        disabled: false,
      },
    ];

    const { getByLabelText, getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={customItems} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedSelect.focus();
    });
    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Red')).toHaveAttribute('data-highlighted', 'true');

    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Blue')).toHaveAttribute('data-highlighted', 'false');
    expect(getByText('Green')).toHaveAttribute('data-highlighted', 'true');
  });

  it('should have aria-label with selected items', async () => {
    const { getByText } = render(
      <MultiSelect
        isMulti
        labelText={labelText}
        items={items}
        initialSelectedItems={['Red', 'Blue']}
      />
    );

    const label = getByText(labelText);

    expect(label).toHaveAttribute(
      'aria-label',
      'Label Multi-select Selected: Red, Blue'
    );
  });

  it('should have aria-label without selected items', async () => {
    const { getByText } = render(
      <MultiSelect isMulti labelText={labelText} items={items} />
    );

    const label = getByText(labelText);

    expect(label).toHaveAttribute('aria-label', 'Label Multi-select');
  });

  describe('events', () => {
    it('onBlur', async () => {
      const onBlur = jest.fn();

      const { findByLabelText } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={items}
          onBlur={onBlur}
        />
      );

      const renderedSelect = await findByLabelText(labelText, {
        selector: 'div',
      });

      act(() => {
        renderedSelect.focus();
        renderedSelect.blur();
      });

      expect(onBlur).toHaveBeenCalled();
    });

    it('onFocus', async () => {
      const onFocus = jest.fn();

      const { findByLabelText } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={items}
          onFocus={onFocus}
        />
      );

      const renderedSelect = await findByLabelText(labelText, {
        selector: 'div',
      });

      act(() => {
        renderedSelect.focus();
      });

      expect(onFocus).toHaveBeenCalled();
    });

    it('onKeyDown', async () => {
      const onKeyDown = jest.fn();

      const { getByLabelText } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={items}
          onKeyDown={onKeyDown}
        />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      act(() => {
        renderedSelect.focus();
      });

      await userEvent.keyboard('{Enter}');

      expect(onKeyDown).toHaveBeenCalled();
    });

    it('onKeyUp', async () => {
      const onKeyUp = jest.fn();

      const { getByLabelText } = render(
        <MultiSelect
          isMulti
          labelText={labelText}
          items={items}
          onKeyUp={onKeyUp}
        />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      act(() => {
        renderedSelect.focus();
      });

      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard('{Enter}');

      expect(onKeyUp).toHaveBeenCalled();
    });
  });
});
