import React from 'react';

import { Meta, StoryFn } from '@storybook/react/types-6-0';
import { HelpOutlinedIcon } from 'react-magma-icons';

import { magma } from '../../theme/magma';
import { Button, ButtonSize, ButtonType, ButtonVariant } from '../Button';
import { ButtonGroup } from '../ButtonGroup';
import { Card } from '../Card';
import { CardBody } from '../Card/CardBody';
import { IconButton } from '../IconButton';
import { LabelPosition } from '../Label';
import { Tooltip } from '../Tooltip';

import { MultiSelectProps, Select, SelectOptions, SelectProps } from './';

export default {
  title: 'Select',
  component: Select,
  argTypes: {
    labelPosition: {
      control: {
        type: 'select',
        options: LabelPosition,
      },
    },
    labelWidth: {
      control: {
        type: 'number',
      },
    },
    isLabelVisuallyHidden: {
      control: {
        type: 'boolean',
      },
    },
    isClearable: {
      control: {
        type: 'boolean',
      },
    },
    initialHighlightedIndex: {
      control: {
        type: 'number',
      },
    },
    defaultSelectedItem: {
      control: {
        type: 'object',
      },
    },
    initialSelectedItem: {
      control: {
        type: 'object',
      },
    },
    defaultSelectedItems: {
      control: {
        type: 'object',
      },
    },
    initialSelectedItems: {
      control: {
        type: 'object',
      },
    },
  },
} as Meta;

export const Default = {
  args: {
    labelText: 'Example',
    items: [
      { label: 'Red', value: 'red', disabled: false },
      { label: 'Blue', value: 'blue', disabled: true },
      { label: 'Green', value: 'green' },
      { label: 'Purple mountain majesty', value: 'purple' },
    ],
    errorMessage: '',
    helperMessage: '',
    isClearable: false,
    isLabelVisuallyHidden: false,
    isMulti: false,
    labelPosition: LabelPosition.top,
  },
};

export const Disabled = {
  args: {
    ...Default.args,
    disabled: true,
  },
};

export const Multi = {
  render: (props: MultiSelectProps<SelectOptions>) => (
    <Select
      {...props}
      isMulti
      items={[
        { label: 'Red', value: 'red' },
        { label: 'Blue', value: 'blue' },
        { label: 'Green', value: 'green' },
      ]}
      initialSelectedItems={[{ label: 'Red', value: 'red' }]}
    />
  ),

  args: {
    ...Default.args,
    disabled: false,
  },
};

const disabledWhileOpenItems = ['Red', 'Blue', 'Green'];

function DisabledWhileOpenExample({ isMulti }: { isMulti: boolean }) {
  const [disabled, setDisabled] = React.useState(false);
  const [disableScheduled, setDisableScheduled] = React.useState(false);
  const [selectedItems, setSelectedItems] = React.useState<string[]>(['Red']);
  const [selectionChanges, setSelectionChanges] = React.useState(0);

  React.useEffect(() => {
    if (!disableScheduled) {
      return;
    }

    const timeout = setTimeout(() => {
      setDisabled(true);
      setDisableScheduled(false);
    }, 3000);

    return () => clearTimeout(timeout);
  }, [disableScheduled]);

  function handleSelectionChange(items: string[]) {
    setSelectedItems(items);
    setSelectionChanges(count => count + 1);
  }

  let status = 'Field is enabled.';

  if (disableScheduled) {
    status = 'Disabling in 3 seconds. Open the list now.';
  } else if (disabled) {
    status = 'Field is disabled.';
  }

  return (
    <>
      <p>
        Click the button to disable the field in 3 seconds, then open the list.
        Once disabled, try selecting another option or clearing the value. The
        selected values and selection change count should stay the same.
      </p>
      <ButtonGroup>
        <Button
          type={ButtonType.button}
          disabled={disabled || disableScheduled}
          onClick={() => setDisableScheduled(true)}
        >
          Disable in 3 seconds
        </Button>
        <Button
          type={ButtonType.button}
          disabled={!disabled && !disableScheduled}
          onClick={() => {
            setDisableScheduled(false);
            setDisabled(false);
          }}
        >
          Enable
        </Button>
      </ButtonGroup>
      <p role="status">{status}</p>
      <p>Selected values: {selectedItems.join(', ') || 'none'}</p>
      <p>Selection changes: {selectionChanges}</p>
      {isMulti ? (
        <Select
          isMulti
          isClearable
          labelText="Multi select"
          items={disabledWhileOpenItems}
          disabled={disabled}
          selectedItems={selectedItems}
          onSelectedItemsChange={changes =>
            handleSelectionChange(changes.selectedItems)
          }
        />
      ) : (
        <Select
          isClearable
          labelText="Select"
          items={disabledWhileOpenItems}
          disabled={disabled}
          selectedItem={selectedItems[0] ?? null}
          onSelectedItemChange={changes =>
            handleSelectionChange(
              changes.selectedItem ? [changes.selectedItem] : []
            )
          }
        />
      )}
    </>
  );
}

export const DisabledWhileOpen = {
  render: ({ isMulti }: { isMulti: boolean }) => (
    <DisabledWhileOpenExample key={String(isMulti)} isMulti={isMulti} />
  ),
  args: {
    isMulti: false,
  },
  argTypes: {
    isMulti: {
      control: { type: 'boolean' },
    },
  },
  parameters: { controls: { include: ['isMulti'] } },
};

const helpLinkLabel = 'Learn more';
const onHelpLinkClick = () => {
  alert('Help link clicked!');
};

const WithContentTemplate: StoryFn<SelectOptions> = args => (
  <Select
    additionalContent={
      <Tooltip content={helpLinkLabel}>
        <IconButton
          aria-label={helpLinkLabel}
          icon={<HelpOutlinedIcon size={magma.iconSizes.small} />}
          onClick={onHelpLinkClick}
          type={ButtonType.button}
          size={ButtonSize.small}
          variant={ButtonVariant.link}
        />
      </Tooltip>
    }
    labelText="Helper icon"
    {...args}
    items={[
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ]}
  />
);

export const WithContent = {
  render: WithContentTemplate,

  args: {
    isMulti: false,
  },
};

export const ErrorMessage = {
  args: {
    ...Default.args,
    errorMessage: 'Please fix this error',
  },
};

export const HelperMessage = {
  args: {
    ...Default.args,
    helperMessage: 'This text is helpful',
  },
};

export const Inverse = {
  args: {
    ...Default.args,
    isMulti: false,
    isInverse: true,
    disabled: false,
  },

  decorators: [
    Story => (
      <Card isInverse>
        <CardBody>
          <Story />
        </CardBody>
      </Card>
    ),
  ],
};

export const LeftAlignedLabel = {
  args: {
    ...Default.args,
    labelPosition: LabelPosition.left,
  },
};

export const LeftAlignedLabelWithContainer = {
  args: {
    ...LeftAlignedLabel.args,
  },

  decorators: [
    Story => (
      <Card>
        <CardBody style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Story />
        </CardBody>
      </Card>
    ),
  ],
};

export const WithDisabledItems = {
  args: {
    ...Default.args,
    items: [
      {
        label: 'First-Item-Disabled',
        value: 'First-Item-Disabled',
        disabled: true,
      },
      { label: 'Red', value: 'red' },
      { label: 'Blue-Disabled', value: 'blue', disabled: true },
      { label: 'Green', value: 'green' },
      { label: 'Purple mountain majesty', value: 'purple' },
      { label: 'Orange-Disabled', value: 'Orange-Disabled', disabled: true },
      { label: 'Yellow-Disabled', value: 'Yellow-Disabled', disabled: true },
    ],
    isClearable: true,
    defaultSelectedItem: {
      label: 'Blue-Disabled',
      value: 'blue',
      disabled: true,
    },
    initialSelectedItem: {
      label: 'Orange-Disabled',
      value: 'disabled',
      disabled: true,
    },
  },
};

export const MultiWithDisabledItems = {
  args: {
    ...Default.args,
    isMulti: true,
    items: [
      { label: 'Red', value: 'red' },
      { label: 'Green', value: 'green' },
      { label: 'Blue-Disabled', value: 'blue', disabled: true },
      { label: 'Purple mountain majesty', value: 'purple', disabled: false },
      { label: 'Orange', value: 'orange', disabled: false },
      { label: 'Yellow-Disabled', value: 'Yellow-Disabled', disabled: true },
    ],
    isClearable: true,
    initialHighlightedIndex: 2,
    defaultSelectedItems: [
      { label: 'Red', value: 'red' },
      { label: 'Orange', value: 'orange', disabled: false },
      { label: 'Yellow-Disabled', value: 'Yellow-Disabled', disabled: true },
    ],
    initialSelectedItems: [
      { label: 'Red', value: 'red' },
      { label: 'Orange', value: 'orange', disabled: false },
      { label: 'Yellow-Disabled', value: 'Yellow-Disabled', disabled: true },
    ],
  },
};

const duplicateLabelItems = [
  { label: 'Red', value: 'red-1' },
  { label: 'Red', value: 'red-2' },
  { label: 'Blue', value: 'blue' },
  { label: 'Green', value: 'green' },
];

export const DuplicateLabels = {
  render: (props: SelectProps<SelectOptions>) => {
    const [selectedItem, setSelectedItem] = React.useState<SelectOptions>(
      duplicateLabelItems[1]
    );

    return (
      <>
        <Select
          {...props}
          items={duplicateLabelItems}
          initialSelectedItem={duplicateLabelItems[1]}
          onSelectedItemChange={changes =>
            setSelectedItem(changes.selectedItem)
          }
        />
        <p>Selected value: {selectedItem?.value ?? 'none'}</p>
      </>
    );
  },

  args: {
    ...Default.args,
    labelText: 'Items with duplicate labels',
  },
};

export const MultiDuplicateLabels = {
  render: (props: MultiSelectProps<SelectOptions>) => {
    const [selectedItems, setSelectedItems] = React.useState<SelectOptions[]>([
      duplicateLabelItems[0],
    ]);

    return (
      <>
        <Select
          {...props}
          isMulti
          items={duplicateLabelItems}
          initialSelectedItems={[duplicateLabelItems[0]]}
          onSelectedItemsChange={changes =>
            setSelectedItems(changes.selectedItems)
          }
        />
        <p>
          Selected values:{' '}
          {selectedItems.map(item => item.value).join(', ') || 'none'}
        </p>
      </>
    );
  },

  args: {
    ...Default.args,
    labelText: 'Multi with duplicate labels',
    isClearable: true,
  },
};
