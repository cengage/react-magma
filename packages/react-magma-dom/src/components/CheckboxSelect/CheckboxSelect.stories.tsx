import React from 'react';

import { Meta } from '@storybook/react-webpack5';
import { HelpIcon } from 'react-magma-icons';

import { magma } from '../../theme/magma';
import {
  Button,
  ButtonColor,
  ButtonSize,
  ButtonType,
  ButtonVariant,
} from '../Button';
import { ButtonGroup } from '../ButtonGroup';
import { Container } from '../Container';
import { IconButton } from '../IconButton';
import { LabelPosition } from '../Label';
import { Tooltip } from '../Tooltip';

import {
  CheckboxSelect,
  CheckboxSelectProps,
  CheckboxSelectSelectionBehavior,
} from '.';

interface RoleOption {
  disabled?: boolean;
  label: string;
  required?: boolean;
  value: string;
}

interface CollaboratorOption extends RoleOption {
  group: string;
}

const roles: RoleOption[] = [
  { label: 'Editor', value: 'editor' },
  { label: 'Owner', value: 'owner' },
  {
    disabled: true,
    label: 'Reader – a disabled item',
    value: 'reader',
  },
  { label: 'Uploader', value: 'uploader' },
  { label: 'Viewer', value: 'viewer' },
];

const bulkSelectionRoles: RoleOption[] = roles.map(role =>
  role.value === 'editor' ? { ...role, disabled: true } : role
);

const classes: RoleOption[] = [
  { label: 'Alvarez, Maria — Course 1A', value: 'course-1a' },
  { label: 'Alvarez, Maria — Course 1B', value: 'course-1b' },
  { label: 'Alvarez, Maria — Course 1C', value: 'course-1c' },
];

const schools: RoleOption[] = [
  {
    label: 'Lincoln Middle School — current school',
    required: true,
    value: 'lincoln-middle',
  },
  {
    label: 'District Online Academy — assigned school',
    required: true,
    value: 'district-online-academy',
  },
  { label: 'Jefferson High School', value: 'jefferson-high' },
  { label: 'Roosevelt Elementary School', value: 'roosevelt-elementary' },
  { label: 'Washington STEM Academy', value: 'washington-stem' },
];

const collaborators: CollaboratorOption[] = [
  {
    group: 'Design',
    label: 'Ava Patel — Product Designer',
    value: 'ava-patel',
  },
  {
    group: 'Design',
    label: 'Marcus Lee — UX Researcher',
    value: 'marcus-lee',
  },
  {
    group: 'Engineering',
    label: 'Priya Shah — Front-end Engineer',
    value: 'priya-shah',
  },
  {
    group: 'Engineering',
    label: 'Daniel Kim — QA Engineer',
    value: 'daniel-kim',
  },
  {
    group: 'Product',
    label: 'Elena Garcia — Product Manager',
    value: 'elena-garcia',
  },
  {
    group: 'Product',
    label: 'Noah Williams — Business Analyst',
    value: 'noah-williams',
  },
];

const statesAndTerritories: RoleOption[] = [
  'Alabama',
  'Alaska',
  'American Samoa',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District of Columbia',
  'Florida',
  'Georgia',
  'Guam',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Northern Mariana Islands',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Puerto Rico',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'U.S. Virgin Islands',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
].map(label => ({
  label,
  value: label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
}));

export default {
  argTypes: {
    ariaDescribedBy: { control: 'text' },
    ariaLabel: { control: 'text' },
    disabled: { control: 'boolean' },
    errorMessage: { control: 'text' },
    hasSelectAll: { control: 'boolean' },
    helperMessage: { control: 'text' },
    isFilterable: { control: 'boolean' },
    isInverse: { control: 'boolean' },
    isLabelVisuallyHidden: { control: 'boolean' },
    labelPosition: {
      control: { type: 'select' },
      options: Object.values(LabelPosition),
    },
    labelWidth: { control: 'number' },
    selectionBehavior: {
      control: { type: 'select' },
      options: Object.values(CheckboxSelectSelectionBehavior),
    },
  },
  component: CheckboxSelect,
  decorators: [
    Story => (
      <div style={{ maxWidth: '400px' }}>
        <Story />
      </div>
    ),
  ],
  title: 'Checkbox Select',
} as Meta;

export const Default = {
  args: {
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const GroupedOptions = {
  render: (props: CheckboxSelectProps<CollaboratorOption>) => (
    <CheckboxSelect {...props} itemToGroup={item => item.group} />
  ),
  args: {
    items: collaborators,
    labelText: 'Project collaborators',
    placeholder: 'Choose collaborators',
  },
};

export const SelectAll = {
  args: {
    hasSelectAll: true,
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const Filterable = {
  args: {
    isFilterable: true,
    items: statesAndTerritories,
    labelText: 'States and territories',
    placeholder: 'Choose states or territories',
  },
};

export const FilterableWithSelectAll = {
  args: {
    filterPlaceholder: 'Search states or territories',
    hasSelectAll: true,
    isFilterable: true,
    items: statesAndTerritories,
    labelText: 'States and territories',
    placeholder: 'Choose states or territories',
  },
};

export const WithInitialSelectedItems = {
  args: {
    defaultSelectedItems: [roles[0], roles[1]],
    hasSelectAll: true,
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const BulkSelectionWithUnavailableItems = {
  args: {
    defaultSelectedItems: [bulkSelectionRoles[0], bulkSelectionRoles[1]],
    hasSelectAll: true,
    helperMessage:
      'Editor is selected but unavailable, and Reader is unavailable and unselected. Test Select all before and after filtering the options.',
    isFilterable: true,
    items: bulkSelectionRoles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const WithRequiredSelectedItems = {
  render: (props: CheckboxSelectProps<RoleOption>) => (
    <CheckboxSelect {...props} isItemRequired={item => !!item.required} />
  ),
  args: {
    hasSelectAll: true,
    helperMessage:
      'Your current and assigned schools are selected automatically and cannot be removed.',
    items: schools,
    labelText: 'Schools',
    placeholder: 'Choose schools',
  },
};

export const DeferredSelection = {
  args: {
    defaultSelectedItems: [roles[0]],
    hasSelectAll: true,
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
    selectionBehavior: CheckboxSelectSelectionBehavior.deferred,
  },
};

export const RequiredItemWhileOpen = {
  render: (props: CheckboxSelectProps<RoleOption>) => {
    const [isEditorRequired, setIsEditorRequired] = React.useState(false);
    const [updatePending, setUpdatePending] = React.useState(false);
    const [exampleVersion, setExampleVersion] = React.useState(0);
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout>>();
    const scenarioItems = React.useMemo(
      () => [{ ...roles[0], required: isEditorRequired }, roles[1]],
      [isEditorRequired]
    );

    React.useEffect(
      () => () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      },
      []
    );

    function scheduleRequiredUpdate() {
      setUpdatePending(true);
      timeoutRef.current = setTimeout(() => {
        setIsEditorRequired(true);
        setUpdatePending(false);
      }, 5000);
    }

    function resetExample() {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setIsEditorRequired(false);
      setUpdatePending(false);
      setExampleVersion(version => version + 1);
    }

    return (
      <>
        <p>
          Click the timer button, then open the list without selecting anything.
          Keep it open until the simulated server update makes Editor required.
          Editor should become checked and unavailable, and the field should
          show 1 selected. Compare the checkbox with the selection count before
          pressing Apply or Cancel.
        </p>
        <p>
          Reset example cancels the timer, closes the list, clears the
          selection, and makes Editor optional again.
        </p>
        <ButtonGroup style={{ marginBottom: magma.spaceScale.spacing04 }}>
          <Button
            color={ButtonColor.primary}
            disabled={updatePending || isEditorRequired}
            onClick={scheduleRequiredUpdate}
            size={ButtonSize.small}
          >
            Make Editor required in 5 seconds
          </Button>
          <Button
            color={ButtonColor.secondary}
            onClick={resetExample}
            size={ButtonSize.small}
          >
            Reset example
          </Button>
        </ButtonGroup>
        <p role="status">
          {updatePending
            ? 'Server update pending. Open the list now.'
            : isEditorRequired
              ? 'Server update received: Editor is now required.'
              : 'Editor is optional. No update scheduled.'}
        </p>
        <CheckboxSelect
          {...props}
          isItemRequired={item => !!item.required}
          items={scenarioItems}
          key={exampleVersion}
        />
      </>
    );
  },
  args: {
    labelText: 'Roles',
    placeholder: 'Choose roles',
    selectionBehavior: CheckboxSelectSelectionBehavior.deferred,
  },
};

export const FilterableWithSelectAllAndDeferredSelection = {
  args: {
    defaultSelectedItems: [statesAndTerritories[0], statesAndTerritories[1]],
    filterPlaceholder: 'Search states or territories',
    hasSelectAll: true,
    isFilterable: true,
    items: statesAndTerritories,
    labelText: 'States and territories',
    placeholder: 'Choose states or territories',
    selectionBehavior: CheckboxSelectSelectionBehavior.deferred,
  },
};

export const WithHelperMessage = {
  args: {
    helperMessage: 'Choose every role that applies.',
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const WithErrorMessage = {
  args: {
    errorMessage: 'Choose at least one role.',
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const LeftLabel = {
  args: {
    items: roles,
    labelPosition: LabelPosition.left,
    labelText: 'Roles',
    labelWidth: 25,
    placeholder: 'Choose roles',
  },
};

export const WithAdditionalContent = {
  render: (props: CheckboxSelectProps<RoleOption>) => (
    <CheckboxSelect
      {...props}
      additionalContent={
        <Tooltip content="Learn more about roles">
          <IconButton
            aria-label="Learn more about roles"
            icon={<HelpIcon size={magma.iconSizes.small} />}
            size={ButtonSize.small}
            type={ButtonType.button}
            variant={ButtonVariant.link}
          />
        </Tooltip>
      }
    />
  ),
  args: {
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const Disabled = {
  args: {
    defaultSelectedItems: [roles[0], roles[1]],
    disabled: true,
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const DisabledWhileOpen = {
  render: (props: CheckboxSelectProps<RoleOption>) => {
    const [disabled, setDisabled] = React.useState(false);
    const [disablePending, setDisablePending] = React.useState(false);
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout>>();

    React.useEffect(
      () => () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      },
      []
    );

    function disableInTwoSeconds() {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setDisabled(false);
      setDisablePending(true);
      timeoutRef.current = setTimeout(() => {
        setDisabled(true);
        setDisablePending(false);
      }, 2000);
    }

    function reEnable() {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setDisabled(false);
      setDisablePending(false);
    }

    return (
      <>
        <p>
          Start the two-second timer, open the menu, and confirm that it closes
          when the field becomes disabled without changing the selection.
        </p>
        <ButtonGroup style={{ marginBottom: magma.spaceScale.spacing04 }}>
          <Button
            color={ButtonColor.primary}
            disabled={disablePending}
            onClick={disableInTwoSeconds}
            size={ButtonSize.small}
          >
            {disablePending ? 'Disabling…' : 'Disable in 2 seconds'}
          </Button>
          <Button
            color={ButtonColor.secondary}
            onClick={reEnable}
            size={ButtonSize.small}
          >
            Re-enable
          </Button>
        </ButtonGroup>
        <CheckboxSelect {...props} disabled={disabled} />
      </>
    );
  },
  args: {
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const Controlled = {
  render: (props: CheckboxSelectProps<RoleOption>) => {
    const [selectedItems, setSelectedItems] = React.useState<RoleOption[]>([
      roles[0],
    ]);

    return (
      <>
        <CheckboxSelect
          {...props}
          onSelectedItemsChange={setSelectedItems}
          selectedItems={selectedItems}
        />
        <p>
          Selected values: {selectedItems.map(item => item.value).join(', ')}
        </p>
      </>
    );
  },
  args: {
    hasSelectAll: true,
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};

export const CustomSelectionSummary = {
  args: {
    defaultSelectedItems: classes,
    hasSelectAll: true,
    items: classes,
    labelText: 'Class',
    placeholder: 'Choose classes',
    renderSelectedItems: (
      selectedItems: RoleOption[],
      { allSelected }: { allSelected: boolean }
    ) =>
      allSelected
        ? `All Classes (${selectedItems.length})`
        : `${selectedItems.length} classes selected`,
  },
};

export const Inverse = {
  render: (props: CheckboxSelectProps<RoleOption>) => (
    <Container isInverse style={{ minHeight: '320px', padding: '24px' }}>
      <CheckboxSelect {...props} isInverse />
    </Container>
  ),
  args: {
    hasSelectAll: true,
    items: roles,
    labelText: 'Roles',
    placeholder: 'Choose roles',
  },
};
