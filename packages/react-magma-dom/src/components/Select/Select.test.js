import React from 'react';

import { act, fireEvent, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelpIcon } from 'react-magma-icons';

import { defaultI18n } from '../../i18n/default';
import { magma } from '../../theme/magma';
import { ButtonSize, ButtonType, ButtonVariant } from '../Button';
import { IconButton } from '../IconButton';
import { LabelPosition } from '../Label';
import { Modal } from '../Modal';
import { Tooltip } from '../Tooltip';

import { Select } from '.';

describe('Select', () => {
  const labelText = 'Label';
  const items = ['Red', 'Blue', 'Green'];

  it('should render a select with items', () => {
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    fireEvent.click(renderedSelect);

    expect(getByText(items[0])).toBeInTheDocument();
  });

  it('should reference the listbox from the combobox with aria-controls', async () => {
    const { getByRole, getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );

    const combobox = getByTestId('selectTriggerButton');

    expect(combobox).toHaveAttribute('role', 'combobox');
    expect(combobox).toHaveAttribute(
      'aria-controls',
      getByRole('listbox', { hidden: true }).id
    );

    jest.useFakeTimers();
    fireEvent.click(combobox);
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();

    expect(combobox).toHaveAttribute('aria-controls', getByRole('listbox').id);
  });

  it('should label the combobox by the label only, without the selected value', () => {
    const { container, getByTestId } = render(
      <Select labelText={labelText} items={items} selectedItem={items[2]} />
    );

    const combobox = getByTestId('selectTriggerButton');
    const label = container.querySelector('label');

    expect(label.id).toBeTruthy();
    expect(combobox).toHaveAttribute('aria-labelledby', label.id);
    expect(combobox.getAttribute('aria-labelledby')).not.toContain(combobox.id);
  });

  it('should reference a custom menuId from the combobox with aria-controls', () => {
    const { getByRole, getByTestId } = render(
      <Select labelText={labelText} items={items} menuId="custom-menu" />
    );

    expect(getByRole('listbox', { hidden: true })).toHaveAttribute(
      'id',
      'custom-menu'
    );
    expect(getByTestId('selectTriggerButton')).toHaveAttribute(
      'aria-controls',
      'custom-menu'
    );
  });

  it('should match the regular dropdown menu styling', async () => {
    const { container, getByLabelText, getByRole } = render(
      <Select labelText={labelText} items={items} />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

    const menu = container.querySelector('ul').parentElement;
    const option = getByRole('option', { name: items[0] });

    expect(menu).toHaveStyleRule('background', magma.colors.neutral0);
    expect(menu).toHaveStyleRule('border-color', magma.colors.neutral200);
    expect(menu).toHaveStyleRule('border-radius', magma.borderRadiusSmall);
    expect(option).toHaveStyleRule('color', magma.colors.brand.navy);
    expect(option).toHaveStyleRule('background', magma.colors.neutral100, {
      target: ':hover',
    });
  });

  it('should match the inverse dropdown menu styling', async () => {
    const { container, getByLabelText, getByRole } = render(
      <Select isInverse labelText={labelText} items={items} />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

    const menu = container.querySelector('ul').parentElement;
    const option = getByRole('option', { name: items[0] });

    expect(menu).toHaveStyleRule('background', magma.colors.neutral1100);
    expect(menu).toHaveStyleRule('border-color', magma.colors.neutral800);
    expect(menu).toHaveStyleRule('border-radius', magma.borderRadiusSmall);
    expect(option).toHaveStyleRule('color', magma.colors.neutral0);
    expect(option).toHaveStyleRule('background', magma.colors.neutral1000, {
      target: ':hover',
    });
  });

  it('should render the dropdown indicator in brand navy', () => {
    const { getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );

    expect(getByTestId('caretDown')).toHaveAttribute(
      'fill',
      magma.colors.brand.navy
    );
  });

  it('should render the inverse dropdown indicator in neutral0', () => {
    const { getByTestId } = render(
      <Select isInverse labelText={labelText} items={items} />
    );

    expect(getByTestId('caretDown')).toHaveAttribute(
      'fill',
      magma.colors.neutral0
    );
  });

  it('should render a select with a passed in placeholder', () => {
    const placeholder = 'Test';

    const { getByText } = render(
      <Select labelText={labelText} items={items} placeholder={placeholder} />
    );

    expect(getByText(placeholder)).toBeInTheDocument();
  });

  it('should render a select with the default i18n placeholder', () => {
    const { getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    expect(getByText(defaultI18n.select.placeholder)).toBeInTheDocument();
  });

  it('should accept items in the default object format', () => {
    const items = [
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    fireEvent.click(renderedSelect);

    expect(getByText(items[0].label)).toBeInTheDocument();
  });

  describe('items with duplicate labels', () => {
    const duplicateLabelItems = [
      { label: 'Red', value: 'red' },
      { label: 'Red', value: 'green' },
      { label: 'Blue', value: 'blue' },
    ];

    it('should only mark the selected item as selected', async () => {
      const { getByLabelText, getAllByRole, getAllByTestId } = render(
        <Select
          labelText={labelText}
          items={duplicateLabelItems}
          initialSelectedItem={{ label: 'Red', value: 'green' }}
        />
      );

      await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

      const options = getAllByRole('option');

      expect(options[0]).toHaveAttribute('aria-selected', 'false');
      expect(options[0]).toHaveAttribute('aria-label', 'Red');
      expect(options[1]).toHaveAttribute('aria-selected', 'true');
      expect(options[1]).toHaveAttribute('aria-label', 'Red is selected');
      expect(getAllByTestId('selectedItemCheck')).toHaveLength(1);
      expect(options[1]).toHaveAttribute('data-highlighted', 'true');
    });

    it('should select the clicked item when another item has the same label', async () => {
      const onSelectedItemChange = jest.fn();
      const { getByLabelText, getAllByRole } = render(
        <Select
          labelText={labelText}
          items={duplicateLabelItems}
          onSelectedItemChange={onSelectedItemChange}
        />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      await userEvent.click(renderedSelect);
      await userEvent.click(getAllByRole('option')[1]);

      expect(onSelectedItemChange).toHaveBeenLastCalledWith(
        expect.objectContaining({ selectedItem: duplicateLabelItems[1] })
      );

      await userEvent.click(renderedSelect);

      const options = getAllByRole('option');

      expect(options[0]).toHaveAttribute('aria-selected', 'false');
      expect(options[1]).toHaveAttribute('aria-selected', 'true');
    });

    it('should keep a selected item whose value is not strictly equal to the matching item value', async () => {
      const { getByLabelText, getAllByRole, getByTestId, rerender } = render(
        <Select
          labelText={labelText}
          items={[
            { label: 'Red', value: 1 },
            { label: 'Blue', value: 2 },
          ]}
          selectedItem={{ label: 'Red', value: '1' }}
        />
      );

      expect(getByTestId('selectedItemText')).toHaveTextContent('Red');

      rerender(
        <Select
          labelText={labelText}
          items={[
            { label: 'Red', value: { id: 1 } },
            { label: 'Blue', value: { id: 2 } },
          ]}
          selectedItem={{ label: 'Blue', value: { id: 2 } }}
        />
      );

      expect(getByTestId('selectedItemText')).toHaveTextContent('Blue');

      await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

      expect(getAllByRole('option')[1]).toHaveAttribute(
        'aria-selected',
        'true'
      );
    });
  });

  it('should accept items in a custom item format', () => {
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
      <Select labelText={labelText} items={items} itemToString={itemToString} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    fireEvent.click(renderedSelect);

    expect(getByText(items[0].representation)).toBeInTheDocument();
  });

  it('should render an items list with the default max height', () => {
    const { container, getByLabelText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    fireEvent.click(renderedSelect);

    expect(container.querySelector('ul')).toHaveStyleRule(
      'max-height',
      magma.select.menu.maxHeight
    );
  });

  it('should render an items list with the passed in max height as a string', () => {
    const maxHeight = '100px';
    const { container, getByLabelText } = render(
      <Select
        itemListMaxHeight={maxHeight}
        labelText={labelText}
        items={items}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    fireEvent.click(renderedSelect);

    expect(container.querySelector('ul')).toHaveStyleRule(
      'max-height',
      maxHeight
    );
  });

  it('should render an items list with the passed in max height as a number', () => {
    const maxHeight = 50;
    const { container, getByLabelText } = render(
      <Select
        itemListMaxHeight={maxHeight}
        labelText={labelText}
        items={items}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    fireEvent.click(renderedSelect);

    expect(container.querySelector('ul')).toHaveStyleRule(
      'max-height',
      `${maxHeight}px`
    );
  });

  it('should render custom item component', () => {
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
      <Select
        labelText={labelText}
        items={items}
        components={{ Item: CustomItem }}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    fireEvent.click(renderedSelect);

    expect(getByText(items[0].label)).toBeInTheDocument();
    expect(getByTestId(items[0].id)).toBeInTheDocument();
  });

  it('should not select an item when typing and select is closed', () => {
    // Use fake timers here for downshift's debounce on input change.
    jest.useFakeTimers();

    const { getByLabelText, getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    renderedSelect.focus();

    fireEvent.keyDown(renderedSelect, { key: 'r' });

    act(() => jest.runAllTimers());

    expect(getByTestId('selectedItemText').textContent).not.toEqual(items[0]);

    jest.useRealTimers();
  });

  it('should allow for selection of an item', () => {
    const { getByLabelText, getByText, getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );

    fireEvent.click(getByLabelText(labelText, { selector: 'div' }));

    fireEvent.click(getByText(items[0]));

    expect(getByTestId('selectedItemText').textContent).toEqual(items[0]);
  });

  it('should call the passed in onIsOpenChange function on select open', () => {
    const onIsOpenChange = jest.fn();

    const { getByLabelText } = render(
      <Select
        labelText={labelText}
        items={items}
        onIsOpenChange={onIsOpenChange}
      />
    );

    fireEvent.click(getByLabelText(labelText, { selector: 'div' }));

    expect(onIsOpenChange).toHaveBeenCalled();
  });

  it('should allow for a controlled select', () => {
    let selectedItem = 'Red';
    const { getByLabelText, getByText, getByTestId, rerender } = render(
      <Select
        labelText={labelText}
        items={items}
        selectedItem={selectedItem}
        onSelectedItemChange={changes => (selectedItem = changes.selectedItem)}
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');

    fireEvent.click(getByLabelText(labelText, { selector: 'div' }));

    fireEvent.click(getByText(items[1]));

    expect(selectedItem).toEqual(items[1]);

    rerender(
      <Select
        labelText={labelText}
        items={items}
        selectedItem={selectedItem}
        onSelectedItemChange={changes => (selectedItem = changes.selectedItem)}
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual(items[1]);
  });

  it('should have an initial selected item', () => {
    const { getByTestId } = render(
      <Select labelText={labelText} items={items} initialSelectedItem="Red" />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');
  });

  it('should not select an item that is not in the items list', () => {
    const { getByTestId } = render(
      <Select labelText={labelText} items={items} selectedItem="Pink" />
    );

    expect(getByTestId('selectedItemText').textContent).not.toEqual('Pink');
  });

  it('should not use the initial selected item if it is not in the items list', () => {
    const { getByTestId } = render(
      <Select labelText={labelText} items={items} initialSelectedItem="Pink" />
    );

    expect(getByTestId('selectedItemText').textContent).not.toEqual('Pink');
  });

  it('should render a disabled item preselected via initialSelectedItem', () => {
    const disabledItems = [
      { label: 'Red', value: 'red', disabled: true },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];

    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={disabledItems}
        initialSelectedItem={disabledItems[0]}
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');
  });

  it('should render a disabled item preselected via selectedItem (controlled)', () => {
    const disabledItems = [
      { label: 'Red', value: 'red', disabled: true },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];

    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={disabledItems}
        selectedItem={disabledItems[0]}
        onSelectedItemChange={() => {}}
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');
  });

  it('should restore a disabled defaultSelectedItem when cleared', () => {
    const disabledItems = [
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue', disabled: true },
      { label: 'Green', value: 'green' },
    ];

    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={disabledItems}
        initialSelectedItem={disabledItems[0]}
        defaultSelectedItem={disabledItems[1]}
        isClearable
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');

    fireEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).toEqual('Blue');
  });

  it('should not allow a disabled preselected item to be reselected from the menu', () => {
    const disabledItems = [
      { label: 'Red', value: 'red', disabled: true },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];

    const { getByLabelText, getByText, getByTestId } = render(
      <Select
        labelText={labelText}
        items={disabledItems}
        initialSelectedItem={disabledItems[0]}
      />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });
    fireEvent.click(renderedSelect);

    expect(getByText('Red', { selector: 'li' })).toHaveAttribute(
      'aria-disabled',
      'true'
    );
    expect(getByTestId('selectedItemText').textContent).toEqual('Red');
  });

  it('should disable the select', () => {
    const { getByLabelText } = render(
      <Select labelText={labelText} items={items} disabled />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toHaveAttribute('disabled');
    expect(renderedSelect).toHaveAttribute('aria-disabled', 'true');
  });

  it('should keep the selection when disabled while open', async () => {
    const onSelectedItemChange = jest.fn();
    const props = {
      labelText,
      items,
      initialSelectedItem: items[0],
      onSelectedItemChange,
    };
    const { getByLabelText, getByText, getByTestId, rerender } = render(
      <Select {...props} />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

    expect(getByText(items[1])).toBeVisible();

    rerender(<Select {...props} disabled />);

    await userEvent.click(getByText(items[1]));

    expect(getByTestId('selectedItemText')).toHaveTextContent(items[0]);
    expect(getByText(items[1])).toHaveAttribute('aria-disabled', 'true');
    expect(onSelectedItemChange).not.toHaveBeenCalled();

    rerender(<Select {...props} />);

    await userEvent.click(getByText(items[1]));

    expect(getByTestId('selectedItemText')).toHaveTextContent(items[1]);
    expect(onSelectedItemChange).toHaveBeenCalledTimes(1);
  });

  it.each(['{Enter}', ' '])(
    'should keep the selection when disabled while open and pressing %s',
    async key => {
      const onSelectedItemChange = jest.fn();
      const props = {
        labelText,
        items,
        initialSelectedItem: items[0],
        onSelectedItemChange,
      };
      const { getByLabelText, getByText, getByTestId, rerender } = render(
        <Select {...props} />
      );

      await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
      await userEvent.keyboard('{End}');

      expect(getByText(items[2])).toHaveAttribute('data-highlighted', 'true');

      rerender(<Select {...props} disabled />);

      await userEvent.keyboard(key);

      expect(getByTestId('selectedItemText')).toHaveTextContent(items[0]);
      expect(onSelectedItemChange).not.toHaveBeenCalled();
    }
  );

  it('should prevent clearing the selection while disabled', async () => {
    const onSelectedItemChange = jest.fn();
    const props = {
      labelText,
      items,
      initialSelectedItem: items[0],
      isClearable: true,
      onSelectedItemChange,
    };
    const { getByTestId, rerender } = render(<Select {...props} disabled />);

    expect(getByTestId('clearIndicator')).toBeDisabled();

    await userEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText')).toHaveTextContent(items[0]);
    expect(onSelectedItemChange).not.toHaveBeenCalled();

    rerender(<Select {...props} />);

    await userEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText')).not.toHaveTextContent(items[0]);
    expect(onSelectedItemChange).toHaveBeenCalledTimes(1);
  });

  it('should prevent a custom clear indicator from changing the disabled selection', async () => {
    const onSelectedItemChange = jest.fn();
    const { getByRole, getByTestId } = render(
      <Select
        labelText={labelText}
        items={items}
        initialSelectedItem={items[0]}
        disabled
        isClearable
        onSelectedItemChange={onSelectedItemChange}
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

    expect(getByTestId('selectedItemText')).toHaveTextContent(items[0]);
    expect(onSelectedItemChange).not.toHaveBeenCalled();
  });

  it('should allow controlled selection updates while disabled', () => {
    const props = { labelText, items, disabled: true };
    const { getByTestId, rerender } = render(
      <Select {...props} selectedItem={items[0]} />
    );

    rerender(<Select {...props} selectedItem={items[1]} />);

    expect(getByTestId('selectedItemText')).toHaveTextContent(items[1]);
  });

  it('should allow a selection to be cleared', () => {
    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={items}
        initialSelectedItem="Red"
        isClearable
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');

    fireEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).not.toEqual('Red');

    expect(getByTestId('selectTriggerButton')).toHaveFocus();
  });

  it('should select the default selected item when cleared', () => {
    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={items}
        initialSelectedItem="Red"
        defaultSelectedItem="Blue"
        isClearable
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');

    fireEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).toEqual('Blue');
  });

  it('should not select the default selected item when cleared if it is not in the items list', () => {
    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={items}
        initialSelectedItem="Red"
        defaultSelectedItem="Pink"
        isClearable
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');

    fireEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).not.toEqual('Pink');
  });

  it('should open select when clicking the enter key', () => {
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    renderedSelect.focus();

    fireEvent.keyDown(renderedSelect, {
      key: 'Enter',
    });

    expect(getByText(items[0])).toBeInTheDocument();
  });

  it('should open select when clicking the spacebar', () => {
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    renderedSelect.focus();

    fireEvent.keyDown(renderedSelect, {
      key: ' ',
    });

    expect(getByText(items[0])).toBeInTheDocument();
  });

  it('should close the menu when escape key is pressed, and retain the active modal', () => {
    const { getByLabelText, getByText, getByTestId, queryByText } = render(
      <Modal testId="modal" isOpen>
        <Select labelText={labelText} items={items} />
      </Modal>
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    renderedSelect.focus();

    fireEvent.keyDown(renderedSelect, {
      key: ' ',
    });

    expect(getByText(items[0])).toBeInTheDocument();

    fireEvent.keyDown(getByLabelText(labelText, { selector: 'div' }), {
      key: 'Escape',
      code: 27,
    });

    expect(queryByText(items[0], { selector: 'Red' })).not.toBeInTheDocument();

    expect(getByTestId('modal')).toBeInTheDocument();
  });

  it('should not open select when clicking another key other than the enter or spacebar', () => {
    // Use fake timers here for downshift's debounce on input change.
    jest.useFakeTimers();

    const { getByLabelText, queryByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    renderedSelect.focus();

    fireEvent.keyDown(renderedSelect, {
      key: 'a',
    });

    act(() => jest.runAllTimers());

    expect(queryByText(items[0])).not.toBeInTheDocument();

    jest.useRealTimers();
  });

  it('should show an error message', () => {
    const errorMessage = 'This is an error';

    const { getByText } = render(
      <Select labelText={labelText} items={items} errorMessage={errorMessage} />
    );

    expect(getByText(errorMessage)).toBeInTheDocument();
  });

  it('should show an helper message', () => {
    const helperMessage = 'This is an error';

    const { getByText } = render(
      <Select
        labelText={labelText}
        items={items}
        helperMessage={helperMessage}
      />
    );

    expect(getByText(helperMessage)).toBeInTheDocument();
  });

  it('should show a left aligned label', () => {
    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={items}
        labelPosition={LabelPosition.left}
      />
    );

    expect(getByTestId('selectContainerElement')).toHaveStyleRule(
      'display',
      'flex'
    );
  });

  it('Should have a defined width for label when labelPosition is "left"', () => {
    const { getByText } = render(
      <Select
        items={items}
        labelPosition={LabelPosition.left}
        labelText={labelText}
        labelWidth={20}
      />
    );
    expect(getByText(labelText)).toHaveStyle('flex-basis: 20%');
  });

  it('should allow you to send in your own components', () => {
    const ClearIndicator = () => (
      <button data-testid="customClearIndicator">Clear</button>
    );

    const { getByTestId } = render(
      <Select
        labelText={labelText}
        isClearable
        items={items}
        selectedItem={items[0]}
        components={{
          ClearIndicator,
        }}
      />
    );

    expect(getByTestId('customClearIndicator')).toBeInTheDocument();
  });

  it('should loop to the first item and last item when down arrow and up arrow is pressed', () => {
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    userEvent.click(renderedSelect);
    userEvent.keyboard('{ArrowDown}');
    expect(getByText('Red')).toHaveAttribute('data-highlighted', 'true');

    userEvent.keyboard('{ArrowDown}');
    expect(getByText('Blue')).toHaveAttribute('data-highlighted', 'true');

    userEvent.keyboard('{ArrowDown}');
    expect(getByText('Green')).toHaveAttribute('data-highlighted', 'true');

    // Looping back to the first item
    userEvent.keyboard('{ArrowDown}');
    expect(getByText('Red')).toHaveAttribute('data-highlighted', 'true');

    // Looping back to the last item
    userEvent.keyboard('{ArrowUp}');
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
      <Select labelText={labelText} items={customItems} />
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

  it('should have updated aria-label for selected item', async () => {
    const { getByLabelText, getByText, getAllByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await userEvent.click(renderedSelect);
    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Red')).toHaveAttribute('aria-label', 'Red');

    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Blue')).toHaveAttribute('aria-label', 'Blue');

    await userEvent.keyboard('{ArrowDown}');
    expect(getByText('Green')).toHaveAttribute('aria-label', 'Green');
    await userEvent.keyboard('{Enter}');

    await userEvent.click(renderedSelect);
    expect(getAllByText('Green')[1]).toHaveAttribute(
      'aria-label',
      'Green is selected'
    );
  });

  describe('additional content', () => {
    const helpLinkLabel = 'Learn more';

    const onHelpLinkClick = () => {
      alert('Help link clicked!');
    };

    it('Should accept additional content', () => {
      const { getByTestId } = render(
        <Select
          additionalContent={
            <Tooltip content={helpLinkLabel}>
              <IconButton
                aria-label={helpLinkLabel}
                icon={<HelpIcon />}
                onClick={onHelpLinkClick}
                testId={'Icon Button'}
                type={ButtonType.button}
                size={ButtonSize.small}
                variant={ButtonVariant.link}
              />
            </Tooltip>
          }
          labelText={labelText}
          items={items}
        />
      );

      expect(getByTestId('Icon Button')).toBeInTheDocument();
    });

    it('Should accept additional content to the right of the multi-select label', () => {
      const { getByTestId } = render(
        <Select
          additionalContent={
            <Tooltip content={helpLinkLabel}>
              <IconButton
                aria-label={helpLinkLabel}
                icon={<HelpIcon />}
                onClick={onHelpLinkClick}
                testId={'Icon Button'}
                type={ButtonType.button}
                size={ButtonSize.small}
                variant={ButtonVariant.link}
              />
            </Tooltip>
          }
          labelText={labelText}
          isMulti
          items={items}
        />
      );

      expect(getByTestId('Icon Button')).toBeInTheDocument();
    });

    it('When label position is left, should accept additional content to display inline with the label and select', () => {
      const { getByTestId } = render(
        <Select
          additionalContent={
            <Tooltip content={helpLinkLabel}>
              <IconButton
                aria-label={helpLinkLabel}
                icon={<HelpIcon />}
                onClick={onHelpLinkClick}
                type={ButtonType.button}
                size={ButtonSize.small}
                variant={ButtonVariant.link}
              />
            </Tooltip>
          }
          labelPosition={LabelPosition.left}
          labelText={labelText}
          items={items}
          data-testid="selectContainerElement"
        />
      );

      expect(getByTestId('selectContainerElement')).toBeInTheDocument();
      expect(getByTestId('selectContainerElement')).toHaveStyleRule(
        'display',
        'flex'
      );
    });

    it('When label position is left and isLabelVisuallyHidden is true, should accept additional content to display along select with a visually hidden label', () => {
      const { getByTestId, getByText } = render(
        <Select
          additionalContent={
            <Tooltip content={helpLinkLabel}>
              <IconButton
                aria-label={helpLinkLabel}
                icon={<HelpIcon />}
                onClick={onHelpLinkClick}
                type={ButtonType.button}
                size={ButtonSize.small}
                variant={ButtonVariant.link}
              />
            </Tooltip>
          }
          isLabelVisuallyHidden
          labelPosition={LabelPosition.left}
          labelText={labelText}
          items={items}
          data-testid="selectContainerElement"
        />
      );

      expect(getByText(labelText)).toHaveStyleRule('height', '1px');

      expect(getByTestId('selectContainerElement')).toBeInTheDocument();
      expect(getByTestId('selectContainerElement')).toHaveStyleRule(
        'display',
        'flex'
      );
    });

    it('Should handle disabled items', () => {
      const items = [
        { label: 'Red', value: 'red', disabled: true },
        { label: 'Blue', value: 'blue', disabled: false },
        { label: 'Green', value: 'green' },
      ];
      const { getByLabelText, getByText } = render(
        <Select labelText={labelText} items={items} />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });
      fireEvent.click(renderedSelect);

      expect(getByText('Red')).toHaveAttribute('aria-disabled', 'true');
      expect(getByText('Blue')).toHaveAttribute('aria-disabled', 'false');
      expect(getByText('Green')).toHaveAttribute('aria-disabled', 'false');
    });
  });

  describe('events', () => {
    it('onBlur', () => {
      const onBlur = jest.fn();

      const { getByLabelText } = render(
        <Select labelText={labelText} items={items} onBlur={onBlur} />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      renderedSelect.focus();

      fireEvent.blur(renderedSelect);

      expect(onBlur).toHaveBeenCalled();
    });

    it('onFocus', () => {
      const onFocus = jest.fn();

      const { getByLabelText } = render(
        <Select labelText={labelText} items={items} onFocus={onFocus} />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      renderedSelect.focus();

      expect(onFocus).toHaveBeenCalled();
    });

    it('onKeyDown', () => {
      const onKeyDown = jest.fn();

      const { getByLabelText } = render(
        <Select labelText={labelText} items={items} onKeyDown={onKeyDown} />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      fireEvent.keyDown(renderedSelect, { key: 'Enter' });

      expect(onKeyDown).toHaveBeenCalled();
    });

    it('onKeyUp', () => {
      const onKeyUp = jest.fn();

      const { getByLabelText } = render(
        <Select labelText={labelText} items={items} onKeyUp={onKeyUp} />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      fireEvent.keyUp(renderedSelect, { key: 'Enter' });

      expect(onKeyUp).toHaveBeenCalled();
    });

    it('selected item should have aria-selected attribute set to true', () => {
      const { getByLabelText, getByRole, getByTestId } = render(
        <Select labelText={labelText} items={items} />
      );

      const renderedSelect = getByLabelText(labelText, {
        selector: 'div',
      });

      userEvent.click(renderedSelect);
      userEvent.keyboard('{ArrowDown}');
      userEvent.keyboard('{Enter}');
      userEvent.click(renderedSelect);

      expect(getByRole('option', { name: /Red/i })).toHaveAttribute(
        'aria-selected',
        'true'
      );
      expect(
        getByRole('option', { name: /Red/i }).contains(
          getByTestId('selectedItemCheck')
        )
      ).toBe(true);

      userEvent.keyboard('{ArrowDown}');
      userEvent.keyboard('{Enter}');
      userEvent.click(renderedSelect);

      expect(getByRole('option', { name: /Red/i })).toHaveAttribute(
        'aria-selected',
        'false'
      );
      expect(getByRole('option', { name: /Blue/i })).toHaveAttribute(
        'aria-selected',
        'true'
      );
      expect(
        getByRole('option', { name: /Blue/i }).contains(
          getByTestId('selectedItemCheck')
        )
      ).toBe(true);
    });
  });
});
