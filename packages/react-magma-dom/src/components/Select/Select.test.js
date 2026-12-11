import React from 'react';

import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { HelpIcon } from 'react-magma-icons';

import { axe } from '../../../axe-helper';
import { defaultI18n } from '../../i18n/default';
import { magma } from '../../theme/magma';
import { DownshiftSelectStateChangeTypes } from '../../utils/downshift';
import { ButtonSize, ButtonType, ButtonVariant } from '../Button';
import { IconButton } from '../IconButton';
import { LabelPosition } from '../Label';
import { Modal } from '../Modal';
import { Tooltip } from '../Tooltip';

import { Select } from '.';
import userEvent from '@testing-library/user-event';

describe('Select', () => {
  const labelText = 'Label';
  const items = ['Red', 'Blue', 'Green'];

  it('should scroll the highlighted option inside its own menu', async () => {
    const scrolledItems = [];
    const previousScrollIntoView = Element.prototype.scrollIntoView;

    Element.prototype.scrollIntoView = function () {
      scrolledItems.push(this.textContent);
    };

    try {
      render(
        <>
          <Select
            labelText="First menu"
            items={['First option']}
            isOpen
            highlightedIndex={0}
          />
          <Select
            labelText="Second menu"
            items={['Second option']}
            isOpen
            highlightedIndex={0}
          />
        </>
      );

      await waitFor(() => {
        expect(scrolledItems).toContain('Second option');
      });
    } finally {
      Element.prototype.scrollIntoView = previousScrollIntoView;
    }
  });

  it('should keep focus on the trigger while selecting with the keyboard', async () => {
    const { getByRole, getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );
    const trigger = getByRole('combobox');

    act(() => trigger.focus());
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}');

    expect(getByTestId('selectedItemText')).toHaveTextContent('Blue');
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('should close only the open menu on Escape and then close its modal', async () => {
    const { getByRole, queryByRole } = render(
      <Modal isOpen>
        <Select labelText={labelText} items={items} />
      </Modal>
    );
    const trigger = getByRole('combobox');

    await userEvent.click(trigger);
    expect(getByRole('listbox')).toBeVisible();

    await userEvent.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(getByRole('dialog')).toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('should render a select with items', async () => {
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    await userEvent.click(renderedSelect);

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

    await userEvent.click(combobox);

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

  it('Does not violate accessibility standards when open', async () => {
    const { container, getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );

    await userEvent.click(getByTestId('selectTriggerButton'));

    const results = await axe(container);

    expect(results).toHaveNoViolations();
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

  it('should render a select with a passed in placeholder', async () => {
    const placeholder = 'Test';

    const { getByText } = render(
      <Select labelText={labelText} items={items} placeholder={placeholder} />
    );

    await waitFor(() => {
      expect(getByText(placeholder)).toBeInTheDocument();
    });
  });

  it('should render a select with the default i18n placeholder', async () => {
    const { getByText } = render(
      <Select labelText={labelText} items={items} />
    );

    await waitFor(() => {
      expect(getByText(defaultI18n.select.placeholder)).toBeInTheDocument();
    });
  });

  it('should accept items in the default object format', async () => {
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

    await userEvent.click(renderedSelect);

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
      <Select labelText={labelText} items={items} itemToString={itemToString} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    expect(renderedSelect).toBeInTheDocument();

    await userEvent.click(renderedSelect);

    expect(getByText(items[0].representation)).toBeInTheDocument();
  });

  it('should render an items list with the default max height', async () => {
    const { container, getByLabelText } = render(
      <Select labelText={labelText} items={items} />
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
      <Select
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

  it('should render an items list with the passed in max height as a number', async () => {
    const maxHeight = 50;

    const { container, getByLabelText } = render(
      <Select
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
      <Select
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
    const { getByLabelText, getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    act(() => {
      renderedSelect.focus();
    });

    await userEvent.keyboard('r');

    expect(getByTestId('selectedItemText').textContent).not.toEqual(items[0]);
  });

  it('should allow for selection of an item', async () => {
    const { getByLabelText, getByText, getByTestId } = render(
      <Select labelText={labelText} items={items} />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
    await userEvent.click(getByText(items[0]));

    expect(getByTestId('selectedItemText').textContent).toEqual(items[0]);
  });

  it('should call the passed in onIsOpenChange function on select open', async () => {
    const onIsOpenChange = jest.fn();

    const { getByLabelText } = render(
      <Select
        labelText={labelText}
        items={items}
        onIsOpenChange={onIsOpenChange}
      />
    );

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));

    expect(onIsOpenChange).toHaveBeenCalled();
  });

  it('should allow for a controlled select', async () => {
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

    await userEvent.click(getByLabelText(labelText, { selector: 'div' }));
    await userEvent.click(getByText(items[1]));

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

  it('should have an initial selected item', async () => {
    const { getByTestId } = render(
      <Select labelText={labelText} items={items} initialSelectedItem="Red" />
    );

    await waitFor(() => {
      expect(getByTestId('selectedItemText').textContent).toEqual('Red');
    });
  });

  it('should not select an item that is not in the items list', async () => {
    const { getByTestId } = render(
      <Select labelText={labelText} items={items} selectedItem="Pink" />
    );

    await waitFor(() => {
      expect(getByTestId('selectedItemText').textContent).not.toEqual('Pink');
    });
  });

  it('should not use the initial selected item if it is not in the items list', async () => {
    const { getByTestId } = render(
      <Select labelText={labelText} items={items} initialSelectedItem="Pink" />
    );

    await waitFor(() => {
      expect(getByTestId('selectedItemText').textContent).not.toEqual('Pink');
    });
  });

  it('should render a disabled item preselected via initialSelectedItem', async () => {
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

  it('should render a disabled item preselected via selectedItem (controlled)', async () => {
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

  it('should restore a disabled defaultSelectedItem when cleared', async () => {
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

    await userEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).toEqual('Blue');
  });

  it('should not allow a disabled preselected item to be reselected from the menu', async () => {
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
    await userEvent.click(renderedSelect);

    expect(getByText('Red', { selector: 'li' })).toHaveAttribute(
      'aria-disabled',
      'true'
    );
    expect(getByTestId('selectedItemText').textContent).toEqual('Red');
  });

  it('should disable the select', async () => {
    const { getByLabelText } = render(
      <Select labelText={labelText} items={items} disabled />
    );

    const renderedSelect = getByLabelText(labelText, { selector: 'div' });

    await waitFor(() => {
      expect(renderedSelect).toHaveAttribute('disabled');
      expect(renderedSelect).toHaveAttribute('aria-disabled', 'true');
    });
  });

  it('should allow a selection to be cleared', async () => {
    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={items}
        initialSelectedItem="Red"
        isClearable
      />
    );

    expect(getByTestId('selectedItemText').textContent).toEqual('Red');

    await userEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).not.toEqual('Red');
    expect(getByTestId('selectTriggerButton')).toHaveFocus();
  });

  it('should select the default selected item when cleared', async () => {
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

    await userEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).toEqual('Blue');
  });

  it('should not select the default selected item when cleared if it is not in the items list', async () => {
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

    await userEvent.click(getByTestId('clearIndicator'));

    expect(getByTestId('selectedItemText').textContent).not.toEqual('Pink');
  });

  it('should open select when clicking the enter key', async () => {
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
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
      <Select labelText={labelText} items={items} />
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
        <Select labelText={labelText} items={items} />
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
      <Select labelText={labelText} items={items} />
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
      <Select labelText={labelText} items={items} errorMessage={errorMessage} />
    );

    await waitFor(() => {
      expect(getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('should show an helper message', async () => {
    const helperMessage = 'This is an error';

    const { getByText } = render(
      <Select
        labelText={labelText}
        items={items}
        helperMessage={helperMessage}
      />
    );

    await waitFor(() => {
      expect(getByText(helperMessage)).toBeInTheDocument();
    });
  });

  it('should show a left aligned label', async () => {
    const { getByTestId } = render(
      <Select
        labelText={labelText}
        items={items}
        labelPosition={LabelPosition.left}
      />
    );

    await waitFor(() => {
      expect(getByTestId('selectContainerElement')).toHaveStyleRule(
        'display',
        'flex'
      );
    });
  });

  it('Should have a defined width for label when labelPosition is "left"', async () => {
    const { getByText } = render(
      <Select
        items={items}
        labelPosition={LabelPosition.left}
        labelText={labelText}
        labelWidth={20}
      />
    );

    await waitFor(() => {
      expect(getByText(labelText)).toHaveStyle('flex-basis: 20%');
    });
  });

  it('should allow you to send in your own components', async () => {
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

    await waitFor(() => {
      expect(getByTestId('customClearIndicator')).toBeInTheDocument();
    });
  });

  it('should loop to the first item and last item when down arrow and up arrow is pressed', async () => {
    const { getByLabelText, getByText } = render(
      <Select labelText={labelText} items={items} />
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

    it('Should accept additional content', async () => {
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

      await waitFor(() => {
        expect(getByTestId('Icon Button')).toBeInTheDocument();
      });
    });

    it('Should accept additional content to the right of the multi-select label', async () => {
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

      await waitFor(() => {
        expect(getByTestId('Icon Button')).toBeInTheDocument();
      });
    });

    it('When label position is left, should accept additional content to display inline with the label and select', async () => {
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

      await waitFor(() => {
        expect(getByTestId('selectContainerElement')).toBeInTheDocument();
        expect(getByTestId('selectContainerElement')).toHaveStyleRule(
          'display',
          'flex'
        );
      });
    });

    it('When label position is left and isLabelVisuallyHidden is true, should accept additional content to display along select with a visually hidden label', async () => {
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

      await waitFor(() => {
        expect(getByText(labelText)).toHaveStyleRule('height', '1px');
        expect(getByTestId('selectContainerElement')).toBeInTheDocument();
        expect(getByTestId('selectContainerElement')).toHaveStyleRule(
          'display',
          'flex'
        );
      });
    });

    it('Should handle disabled items', async () => {
      const items = [
        { label: 'Red', value: 'red', disabled: true },
        { label: 'Blue', value: 'blue', disabled: false },
        { label: 'Green', value: 'green' },
      ];

      const { getByLabelText, getByText } = render(
        <Select labelText={labelText} items={items} />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      await userEvent.click(renderedSelect);

      expect(getByText('Red')).toHaveAttribute('aria-disabled', 'true');
      expect(getByText('Blue')).toHaveAttribute('aria-disabled', 'false');
      expect(getByText('Green')).toHaveAttribute('aria-disabled', 'false');
    });
  });

  describe('events', () => {
    it('onBlur', async () => {
      const onBlur = jest.fn();

      const { findByLabelText } = render(
        <Select labelText={labelText} items={items} onBlur={onBlur} />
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
        <Select labelText={labelText} items={items} onFocus={onFocus} />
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
        <Select labelText={labelText} items={items} onKeyDown={onKeyDown} />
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
        <Select labelText={labelText} items={items} onKeyUp={onKeyUp} />
      );

      const renderedSelect = getByLabelText(labelText, { selector: 'div' });

      act(() => {
        renderedSelect.focus();
      });

      await userEvent.keyboard('{Enter}');
      await userEvent.keyboard('{Enter}');

      expect(onKeyUp).toHaveBeenCalled();
    });

    it('selected item should have aria-selected attribute set to true', async () => {
      const { getByLabelText, getByRole, getByTestId } = render(
        <Select labelText={labelText} items={items} />
      );

      const renderedSelect = getByLabelText(labelText, {
        selector: 'div',
      });

      await userEvent.click(renderedSelect);
      await userEvent.keyboard('{Enter}');
      await userEvent.click(renderedSelect);

      expect(getByRole('option', { name: /Red/i })).toHaveAttribute(
        'aria-selected',
        'true'
      );
      expect(
        getByRole('option', { name: /Red/i }).contains(
          getByTestId('selectedItemCheck')
        )
      ).toBe(true);

      await userEvent.keyboard('{ArrowDown}');
      await userEvent.keyboard('{Enter}');
      await userEvent.click(renderedSelect);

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

describe('Select accepted clear announcements', () => {
  it.each(['native', 'legacy', 'controlled'])(
    'does not announce a clear rejected by the %s owner',
    async owner => {
      const retainSelection = state => state;
      const { getByTestId, queryByText } = render(
        <Select
          labelText="Color"
          items={['Red', 'Blue']}
          initialSelectedItem="Red"
          isClearable
          {...(owner === 'native'
            ? { downshift: { select: { stateReducer: retainSelection } } }
            : owner === 'legacy'
              ? { stateReducer: retainSelection }
              : { selectedItem: 'Red' })}
        />
      );

      await userEvent.click(getByTestId('clearIndicator'));
      expect(getByTestId('selectedItemText')).toHaveTextContent('Red');
      expect(queryByText('Color has been cleared')).not.toBeInTheDocument();
    }
  );

  it.each(['native', 'legacy'])(
    'announces an actual clear accepted by the %s reducer',
    async owner => {
      const acceptSelection = (_state, action) => action.changes;
      const { getByTestId, getByText } = render(
        <Select
          labelText="Color"
          items={['Red', 'Blue']}
          initialSelectedItem="Red"
          isClearable
          {...(owner === 'native'
            ? { downshift: { select: { stateReducer: acceptSelection } } }
            : { stateReducer: acceptSelection })}
        />
      );

      await userEvent.click(getByTestId('clearIndicator'));
      expect(getByTestId('selectedItemText')).not.toHaveTextContent('Red');
      expect(getByText('Color has been cleared')).toBeInTheDocument();
    }
  );

  it('does not announce a clear when reset restores a selected default', async () => {
    const { getByTestId, queryByText } = render(
      <Select
        labelText="Color"
        items={['Red', 'Blue']}
        initialSelectedItem="Red"
        defaultSelectedItem="Blue"
        isClearable
      />
    );

    await userEvent.click(getByTestId('clearIndicator'));
    expect(getByTestId('selectedItemText')).toHaveTextContent('Blue');
    expect(queryByText('Color has been cleared')).not.toBeInTheDocument();
  });
});

describe('Select delayed controlled clear announcements', () => {
  it.each([false, true])(
    'announces when a controlled owner accepts reset in a later commit (native=%s)',
    native => {
      let acceptClear;
      function Consumer() {
        const [selectedItem, setSelectedItem] = React.useState('Red');
        const onSelectedItemChange = changes => {
          acceptClear = () => setSelectedItem(changes.selectedItem);
        };

        return (
          <Select
            labelText="Color"
            items={['Red', 'Blue']}
            isClearable
            selectedItem={selectedItem}
            {...(native
              ? { downshift: { select: { onSelectedItemChange } } }
              : { onSelectedItemChange })}
          />
        );
      }
      const { getByTestId, getByText, queryByText } = render(<Consumer />);

      fireEvent.click(getByTestId('clearIndicator'));
      expect(queryByText('Color has been cleared')).not.toBeInTheDocument();
      act(() => acceptClear());
      expect(getByText('Color has been cleared')).toBeInTheDocument();
    }
  );

  it('discards a pending clear when another selection is accepted', () => {
    let updateSelection;
    function Consumer() {
      const [selectedItem, setSelectedItem] = React.useState('Red');

      updateSelection = setSelectedItem;

      return (
        <Select
          labelText="Color"
          items={['Red', 'Blue']}
          isClearable
          selectedItem={selectedItem}
        />
      );
    }
    const { getByTestId, queryByText } = render(<Consumer />);

    fireEvent.click(getByTestId('clearIndicator'));
    act(() => updateSelection('Blue'));
    act(() => updateSelection(null));
    expect(queryByText('Color has been cleared')).not.toBeInTheDocument();
  });
});

it('retains Select clear intent when the controlled value is recreated and relabeled', () => {
  let updateSelection;
  const initialItem = { value: 'red', label: 'Red' };
  function Consumer() {
    const [selectedItem, setSelectedItem] = React.useState(initialItem);

    updateSelection = setSelectedItem;

    return (
      <Select
        labelText="Color"
        items={selectedItem ? [selectedItem] : [initialItem]}
        selectedItem={selectedItem}
        isClearable
      />
    );
  }
  const { getByTestId, getByText, queryByText } = render(<Consumer />);

  fireEvent.click(getByTestId('clearIndicator'));
  act(() => updateSelection({ value: 'red', label: 'Crimson' }));
  expect(queryByText('Color has been cleared')).not.toBeInTheDocument();
  act(() => updateSelection(null));
  expect(getByText('Color has been cleared')).toBeInTheDocument();
});

it('discards Select clear intent after another keyboard interaction', () => {
  let acceptClear;
  function Consumer() {
    const [selectedItem, setSelectedItem] = React.useState('Red');

    acceptClear = () => setSelectedItem(null);

    return (
      <Select
        labelText="Color"
        items={['Red', 'Blue']}
        selectedItem={selectedItem}
        isClearable
      />
    );
  }
  const { getByTestId, getByRole, queryByText } = render(<Consumer />);

  fireEvent.click(getByTestId('clearIndicator'));
  fireEvent.keyDown(getByRole('combobox'), { key: 'ArrowDown' });
  act(() => acceptClear());
  expect(queryByText('Color has been cleared')).not.toBeInTheDocument();
});

it('announces Select delayed native clearing that overrides a matching default', () => {
  let acceptClear;
  function Consumer() {
    const [selectedItem, setSelectedItem] = React.useState('Red');

    return (
      <Select
        labelText="Color"
        items={['Red', 'Blue']}
        selectedItem={selectedItem}
        defaultSelectedItem="Red"
        isClearable
        downshift={{
          select: {
            stateReducer: (_state, action) =>
              action.type === DownshiftSelectStateChangeTypes.FunctionReset
                ? { ...action.changes, selectedItem: null, inputValue: '' }
                : action.changes,
            onSelectedItemChange: changes => {
              acceptClear = () => setSelectedItem(changes.selectedItem);
            },
          },
        }}
      />
    );
  }
  const { getByTestId, getByText, queryByText } = render(<Consumer />);

  fireEvent.click(getByTestId('clearIndicator'));
  expect(queryByText('Color has been cleared')).not.toBeInTheDocument();
  act(() => acceptClear());
  expect(getByText('Color has been cleared')).toBeInTheDocument();
});
