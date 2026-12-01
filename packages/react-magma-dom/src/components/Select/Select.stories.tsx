import React from 'react';

import { Meta, StoryFn } from '@storybook/react-webpack5';
import { HelpOutlinedIcon } from 'react-magma-icons';

import { I18nContext } from '../../i18n';
import { defaultI18n } from '../../i18n/default';
import { magma } from '../../theme/magma';
import { Button, ButtonSize, ButtonType, ButtonVariant } from '../Button';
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
      control: { type: 'select' },
      options: Object.values(LabelPosition),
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

export const ControlledSelectedItem = {
  render: () => {
    const items = [
      { label: 'Red', value: 'red' },
      { label: 'Blue', value: 'blue' },
      { label: 'Green', value: 'green' },
    ];
    const [selectedItem, setSelectedItem] =
      React.useState<SelectOptions | null>(items[0]);

    return (
      <>
        <Select
          labelText="Controlled selected item"
          items={items}
          selectedItem={selectedItem}
          onSelectionChange={setSelectedItem}
        />
        <p>Selected value: {selectedItem?.value ?? 'none'}</p>
        <Button type={ButtonType.button} onClick={() => setSelectedItem(null)}>
          Clear selection
        </Button>
      </>
    );
  },
};

export const DeprecatedCircularNavigation = {
  args: {
    ...Default.args,
    labelText: 'Deprecated circular navigation',
    circularNavigation: false,
  },
};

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

export const InitialHighlightedItem = {
  args: {
    labelText: 'Long list',
    items: Array.from({ length: 30 }, (_, index) => `Item ${index}`),
    initialHighlightedIndex: 20,
    itemListMaxHeight: 120,
  },
};

/** Consumer fixture for incremental adoption of native Downshift contracts. */
export const NativeApi = {
  render: () => {
    const [single, setSingle] = React.useState<string | null>(null);
    const [multiple, setMultiple] = React.useState<string[]>([]);
    const [legacyCalls, setLegacyCalls] = React.useState(0);

    return (
      <>
        <Select
          labelText="Native single color"
          items={['Red', 'Green', 'Blue']}
          onSelectedItemChange={() => setLegacyCalls(count => count + 1)}
          downshift={{
            select: {
              onSelectedItemChange: changes => setSingle(changes.selectedItem),
              getA11yStatusMessage: () => '',
            },
          }}
        />
        <output data-testid="native-single-selection">
          {single ?? 'None'}
        </output>
        <output data-testid="native-legacy-calls">{legacyCalls}</output>
        <Select
          isMulti
          labelText="Native multiple colors"
          items={['Red', 'Green', 'Blue']}
          downshift={{
            select: { getA11yStatusMessage: () => '' },
            multipleSelection: {
              onSelectedItemsChange: changes =>
                setMultiple(changes.selectedItems),
              getA11yStatusMessage: state =>
                `Native chips: ${state.selectedItems.join(', ') || 'None'}`,
            },
          }}
        />
        <output data-testid="native-multiple-selection">
          {multiple.join(', ') || 'None'}
        </output>
      </>
    );
  },
};

export const LocalizedFallbackMessages = {
  render: args => (
    <I18nContext.Provider
      value={{
        ...defaultI18n,
        select: {
          ...defaultI18n.select,
          itemSelectedAnnounce: 'Custom choice: {selectedItem}',
          noResultsAnnounce: 'Custom: no matches',
          singleResultAnnounce: 'Custom: {resultCount} match',
          multipleResultsAnnounce: 'Custom: {resultCount} matches',
        },
      }}
    >
      <Select {...args} />
    </I18nContext.Provider>
  ),
  args: {
    labelText: 'Localized fallback messages',
    items: ['Red', 'Green', 'Blue'],
    isClearable: true,
  },
};
