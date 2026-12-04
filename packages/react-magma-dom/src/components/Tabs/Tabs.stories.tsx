import React from 'react';

import styled from '@emotion/styled';
import { DecoratorFn } from '@storybook/react';
import { StoryObj, StoryFn, Meta } from '@storybook/react/types-6-0';
import {
  AssignmentOutlinedIcon,
  Book2OutlinedIcon,
  GradeOutlinedIcon,
  PeopleOutlineIcon,
  AndroidOutlinedIcon,
  MailOutlinedIcon,
  NotificationsOutlinedIcon,
} from 'react-magma-icons';

import { magma } from '../../theme/magma';
import { Alert } from '../Alert';
import { AlertVariant } from '../AlertBase';
import { Button } from '../Button';
import { CustomTab } from './CustomTab';
import { TabsOrientation, TabsTextTransform } from './shared';
import { Tab } from './Tab';
import { TabPanel } from './TabPanel';
import { TabPanelsContainer } from './TabPanelsContainer';
import { TabsContainer } from './TabsContainer';
import { Combobox } from '../Combobox';
import { Container } from '../Container';
import {
  Dropdown,
  DropdownButton,
  DropdownContent,
  DropdownMenuItem,
} from '../Dropdown';
import { Heading } from '../Heading';
import { Select } from '../Select';

import {
  Tabs,
  TabsIconPosition,
  TabsAlignment,
  TabsBorderPosition,
  TabsProps,
  TabsScrollSpyContainer,
  TabScrollSpyPanel,
} from '.';

export default {
  title: 'Tabs',
  component: Tabs,
  decorators: [
    (Story, context) => (
      <Container
        isInverse={context.args.isInverse}
        style={{
          backgroundColor: context.args.isInverse
            ? magma.colors.neutral1100
            : undefined,
          padding: '20px',
        }}
      >
        <Story />
      </Container>
    ),
  ],
  argTypes: {
    alignment: {
      control: {
        type: 'select',
        options: TabsAlignment,
      },
    },
    borderPosition: {
      control: {
        type: 'select',
        options: TabsBorderPosition,
      },
    },
    hasBorder: {
      control: { type: 'boolean' },
    },
    iconPosition: {
      control: {
        type: 'select',
        options: TabsIconPosition,
      },
    },
    orientation: {
      control: {
        type: 'select',
        options: TabsOrientation,
      },
    },
    textTransform: {
      control: {
        type: 'select',
        options: TabsTextTransform,
      },
    },
    isInverse: {
      control: {
        type: 'boolean',
      },
    },
    isFullWidth: {
      control: {
        type: 'boolean',
      },
    },
  },
} as Meta;

const Template: StoryFn<TabsProps> = args => (
  <TabsContainer>
    <Tabs aria-label="Sample Tabs" {...args}>
      <Tab>Main Page</Tab>
      <Tab>FAQ</Tab>
      <Tab>About Us</Tab>
      <Tab disabled>Disabled</Tab>
    </Tabs>
    <TabPanelsContainer>
      <TabPanel>
        <div>Main page</div>
      </TabPanel>
      <TabPanel>
        <div>FAQ</div>
      </TabPanel>
      <TabPanel>
        <div>About us</div>
      </TabPanel>
    </TabPanelsContainer>
  </TabsContainer>
);

export const Default = {
  render: Template,
  args: {},
  parameters: { controls: { exclude: ['iconPosition'] } },
};

export const FullWidth = {
  render: Template,
  args: {
    isFullWidth: true,
  },
  parameters: { controls: { exclude: ['iconPosition'] } },
};

const longTabLabels = [
  'Course Overview',
  'Student Enrollment and Registration Management',
  'Assignment Settings and Submission Options',
  'Gradebook Configuration and Grading Policies',
  'Learning Objectives and Competency Alignment',
  'Attendance Tracking',
  'Discussion Boards',
  'Assessment Results',
  'Accessibility Options',
  'Instructor Resources',
];

const longTabIcons = [
  <Book2OutlinedIcon key="course-overview" />,
  <PeopleOutlineIcon key="enrollment" />,
  <AssignmentOutlinedIcon key="assignment-settings" />,
  <GradeOutlinedIcon key="gradebook" />,
  <Book2OutlinedIcon key="learning-objectives" />,
  <PeopleOutlineIcon key="attendance" />,
  <AssignmentOutlinedIcon key="discussions" />,
  <GradeOutlinedIcon key="assessment" />,
  <Book2OutlinedIcon key="accessibility" />,
  <PeopleOutlineIcon key="resources" />,
];

const LongLabelsTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer>
    <Tabs aria-label="Course management" {...args}>
      {longTabLabels.map(label => (
        <Tab key={label}>{label}</Tab>
      ))}
    </Tabs>
    <TabPanelsContainer>
      {longTabLabels.map(label => (
        <TabPanel key={label}>
          <div>{label} content</div>
        </TabPanel>
      ))}
    </TabPanelsContainer>
  </TabsContainer>
);

export const LongLabels = {
  render: LongLabelsTemplate,
  args: {
    isFullWidth: false,
  },
  parameters: { controls: { exclude: ['iconPosition'] } },
};

const LongLabelsWithIconsTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer>
    <Tabs aria-label="Course management" {...args}>
      {longTabLabels.map((label, index) => (
        <Tab icon={longTabIcons[index]} key={label}>
          {label}
        </Tab>
      ))}
    </Tabs>
    <TabPanelsContainer>
      {longTabLabels.map(label => (
        <TabPanel key={label}>
          <div>{label} content</div>
        </TabPanel>
      ))}
    </TabPanelsContainer>
  </TabsContainer>
);

export const LongLabelsWithIcons = {
  render: LongLabelsWithIconsTemplate,
  args: {
    iconPosition: TabsIconPosition.left,
    isFullWidth: false,
  },
};

const VerticalTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer
    style={{ alignItems: 'flex-start', flexWrap: 'nowrap', gap: '24px' }}
  >
    <Tabs
      aria-label="Course management"
      style={{ flex: '0 0 320px', width: '320px' }}
      {...args}
    >
      {longTabLabels.slice(0, 4).map(label => (
        <Tab key={label}>{label}</Tab>
      ))}
    </Tabs>
    <TabPanelsContainer style={{ minWidth: 0 }}>
      {longTabLabels.slice(0, 4).map(label => (
        <TabPanel key={label}>
          <div>{label} content</div>
        </TabPanel>
      ))}
    </TabPanelsContainer>
  </TabsContainer>
);

export const Vertical = {
  render: VerticalTemplate,
  args: {
    orientation: TabsOrientation.vertical,
  },
  parameters: { controls: { exclude: ['iconPosition'] } },
};

const verticalTabsWithIcons = [
  { icon: longTabIcons[0], label: longTabLabels[0] },
  { icon: longTabIcons[1], label: longTabLabels[1] },
  { icon: longTabIcons[2], label: longTabLabels[2] },
  { icon: longTabIcons[3], label: longTabLabels[3] },
];

const VerticalWithIconsTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer
    style={{ alignItems: 'flex-start', flexWrap: 'nowrap', gap: '24px' }}
  >
    <Tabs
      aria-label="Course management"
      style={{ flex: '0 0 320px', width: '320px' }}
      {...args}
    >
      {verticalTabsWithIcons.map(({ icon, label }) => (
        <Tab icon={icon} key={label}>
          {label}
        </Tab>
      ))}
    </Tabs>
    <TabPanelsContainer style={{ minWidth: 0 }}>
      {verticalTabsWithIcons.map(({ label }) => (
        <TabPanel key={label}>
          <div>{label} content</div>
        </TabPanel>
      ))}
    </TabPanelsContainer>
  </TabsContainer>
);

export const VerticalWithIcons = {
  render: VerticalWithIconsTemplate,
  args: {
    iconPosition: TabsIconPosition.left,
    orientation: TabsOrientation.vertical,
  },
};

const IconTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer>
    <Tabs aria-label="Sample Tabs" {...args}>
      <Tab icon={<MailOutlinedIcon />}>First item</Tab>
      <Tab icon={<AndroidOutlinedIcon />}>Second item</Tab>
      <Tab icon={<NotificationsOutlinedIcon />}>Third item</Tab>
    </Tabs>
    <TabPanelsContainer>
      <TabPanel>
        <div>Email</div>
      </TabPanel>
      <TabPanel>
        <div>Android</div>
      </TabPanel>
      <TabPanel>
        <div>Notifications</div>
      </TabPanel>
    </TabPanelsContainer>
  </TabsContainer>
);

export const Icon = {
  render: IconTemplate,

  args: {
    ...Default.args,
    iconPosition: TabsIconPosition.left,
  },
};

const IconOnlyTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer>
    <Tabs aria-label="Sample Tabs" {...args}>
      <Tab icon={<MailOutlinedIcon />} aria-label="email" />
      <Tab icon={<AndroidOutlinedIcon />} aria-label="android" />
      <Tab icon={<NotificationsOutlinedIcon />} aria-label="notifications" />
    </Tabs>
    <TabPanelsContainer>
      <TabPanel>
        <div>Email</div>
      </TabPanel>
      <TabPanel>
        <div>Android</div>
      </TabPanel>
      <TabPanel>
        <div>Notifications</div>
      </TabPanel>
    </TabPanelsContainer>
  </TabsContainer>
);

export const IconOnly = {
  render: IconOnlyTemplate,
  args: { ...Default.args },
  parameters: { ...Default.parameters },
};

const ScrollingTemplate: StoryFn<
  TabsProps & { activeIndex: number }
> = args => (
  <div>
    <TabsContainer
      style={{
        maxWidth: '600px',
        height:
          args.orientation === TabsOrientation.vertical ? '300px' : 'auto',
      }}
      activeIndex={args.activeIndex}
    >
      <Tabs aria-label="Sample Tabs" {...args}>
        <Tab>First item</Tab>
        <Tab>Second item</Tab>
        <Tab>Third item</Tab>
        <Tab>Fourth item</Tab>
        <Tab>Fifth item</Tab>
        <Tab>Sixth item</Tab>
        <Tab>Seventh item</Tab>
        <Tab>Eight item</Tab>
        <Tab>Ninth item</Tab>
        <Tab>Tenth item</Tab>
        <Tab>Eleventh item</Tab>
        <Tab>Last item</Tab>
      </Tabs>
      <TabPanelsContainer>
        <TabPanel>
          <div>Email</div>
        </TabPanel>
        <TabPanel>
          <div>Android</div>
        </TabPanel>
        <TabPanel>
          <div>Notifications</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
        <TabPanel>
          <div>Tab content</div>
        </TabPanel>
      </TabPanelsContainer>
    </TabsContainer>
  </div>
);

export const Scrolling = {
  render: ScrollingTemplate,

  args: {
    ...Default.args,
    orientation: TabsOrientation.vertical,
    activeIndex: 0,
  },

  parameters: { ...Default.parameters },
};

const scrollContent = (
  <>
    <p>
      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
      dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
      proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
    <p>
      Amet aliquam id diam maecenas ultricies mi. Venenatis tellus in metus
      vulputate eu scelerisque felis imperdiet. Tristique sollicitudin nibh sit
      amet commodo nulla facilisi nullam. Facilisis sed odio morbi quis commodo
      odio aenean. Odio tempor orci dapibus ultrices in iaculis nunc sed augue.
      In arcu cursus euismod quis viverra nibh cras. Tincidunt ornare massa eget
      egestas purus viverra accumsan in nisl. Porta nibh venenatis cras sed
      felis. Felis donec et odio pellentesque diam. Aliquam ut porttitor leo a
      diam sollicitudin. Sed sed risus pretium quam vulputate dignissim
      suspendisse in. Fringilla ut morbi tincidunt augue interdum. Vel elit
      scelerisque mauris pellentesque pulvinar.
    </p>
    <p>
      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
      dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
      proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
    </p>
    <p>
      Amet aliquam id diam maecenas ultricies mi. Venenatis tellus in metus
      vulputate eu scelerisque felis imperdiet. Tristique sollicitudin nibh sit
      amet commodo nulla facilisi nullam. Facilisis sed odio morbi quis commodo
      odio aenean. Odio tempor orci dapibus ultrices in iaculis nunc sed augue.
      In arcu cursus euismod quis viverra nibh cras. Tincidunt ornare massa eget
      egestas purus viverra accumsan in nisl. Porta nibh venenatis cras sed
      felis. Felis donec et odio pellentesque diam. Aliquam ut porttitor leo a
      diam sollicitudin. Sed sed risus pretium quam vulputate dignissim
      suspendisse in. Fringilla ut morbi tincidunt augue interdum. Vel elit
      scelerisque mauris pellentesque pulvinar.
    </p>
  </>
);

const scrollSpyDeprecationMessage =
  '<TabsScrollSpyContainer> and <TabScrollSpyPanel> are planned for removal in an upcoming release due to accessibility limitations. Avoid using these components in new code. There is currently no direct replacement in React Magma.';

const withScrollSpyDeprecation: DecoratorFn = (Story, context) => (
  <>
    <Alert variant={AlertVariant.warning} isInverse={context.args.isInverse}>
      <strong>Deprecated.</strong> {scrollSpyDeprecationMessage}
    </Alert>
    <Story />
  </>
);

const ScrollSpyTemplate: StoryFn<TabsProps> = args => (
  <TabsScrollSpyContainer isInverse={args.isInverse}>
    <TabScrollSpyPanel tabLabel="Card 1">
      <Heading level={4}>Area 1</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel tabLabel="Card 2">
      <Heading level={4}>Area 2</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel tabLabel="Card 3">
      <Heading level={4}>Area 3</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel tabLabel="Card 4">
      <Heading level={4}>Area 4</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel tabLabel="Card 5">
      <Heading level={4}>Area 5</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
  </TabsScrollSpyContainer>
);

export const ScrollSpy = {
  render: ScrollSpyTemplate,

  decorators: [withScrollSpyDeprecation],

  args: {
    ...Default.args,
  },

  parameters: {
    docs: {
      description: {
        story: `**Deprecated.** ${scrollSpyDeprecationMessage}`,
      },
    },
    controls: {
      exclude: ['iconPosition', 'alignment', 'borderPosition', 'orientation'],
    },
  },
};

const ScrollSpyTemplateIcons: StoryFn<TabsProps> = args => (
  <TabsScrollSpyContainer isInverse={args.isInverse}>
    <TabScrollSpyPanel icon={<AndroidOutlinedIcon />} tabLabel="Card 1">
      <Heading level={4}>Area 1</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel icon={<AndroidOutlinedIcon />} tabLabel="Card 2">
      <Heading level={4}>Area 2</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel icon={<AndroidOutlinedIcon />} tabLabel="Card 3">
      <Heading level={4}>Area 3</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel icon={<AndroidOutlinedIcon />} tabLabel="Card 4">
      <Heading level={4}>Area 4</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
    <TabScrollSpyPanel icon={<AndroidOutlinedIcon />} tabLabel="Card 5">
      <Heading level={4}>Area 5</Heading>
      {scrollContent}
    </TabScrollSpyPanel>
  </TabsScrollSpyContainer>
);

export const ScrollSpyIcons = {
  render: ScrollSpyTemplateIcons,

  decorators: [withScrollSpyDeprecation],

  args: {
    ...Default.args,
  },

  parameters: {
    docs: {
      description: {
        story: `**Deprecated.** ${scrollSpyDeprecationMessage}`,
      },
    },
    controls: {
      exclude: ['iconPosition', 'alignment', 'borderPosition', 'orientation'],
    },
  },
};

const InverseTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer>
    <Tabs aria-label="Sample Tabs" {...args}>
      <Tab>First item</Tab>
      <Tab>Second item</Tab>
      <Tab>Third item</Tab>
      <Tab disabled>Disabled</Tab>
    </Tabs>
    <TabPanelsContainer>
      <TabPanel isInverse={args.isInverse}>
        <div>Email</div>
      </TabPanel>
      <TabPanel isInverse={args.isInverse}>
        <div>Android</div>
      </TabPanel>
      <TabPanel isInverse={args.isInverse}>
        <div>Notifications</div>
      </TabPanel>
    </TabPanelsContainer>
  </TabsContainer>
);

export const Inverse = {
  render: InverseTemplate,

  args: {
    ...Default.args,
    isInverse: true,
  },

  parameters: { ...Default.parameters },
};

const WithDropdownTemplate: StoryFn<TabsProps> = args => (
  <TabsContainer>
    <Tabs aria-label="Sample Tabs" {...args}>
      <Tab>Dropdown</Tab>
      <Tab>Select</Tab>
      <Tab>ComboBox</Tab>
    </Tabs>
    <TabPanelsContainer>
      <TabPanel>
        <Dropdown>
          <DropdownButton>Basic Dropdown</DropdownButton>
          <DropdownContent>
            <DropdownMenuItem>Menu item 1</DropdownMenuItem>
            <DropdownMenuItem>Menu item number two</DropdownMenuItem>
            <DropdownMenuItem>Menu item number two</DropdownMenuItem>
            <DropdownMenuItem>Menu item number two</DropdownMenuItem>
            <DropdownMenuItem>Menu item number two</DropdownMenuItem>
            <DropdownMenuItem>Menu item number two</DropdownMenuItem>
            <DropdownMenuItem>Menu item number two</DropdownMenuItem>
          </DropdownContent>
        </Dropdown>
      </TabPanel>
      <TabPanel>
        <Select
          labelText="Select Example"
          items={[
            { label: 'Red', value: 'red' },
            { label: 'Blue', value: 'blue' },
            { label: 'Green', value: 'green' },
            { label: 'Yellow', value: 'yellow' },
          ]}
        />
      </TabPanel>
      <TabPanel>
        <Combobox
          isMulti
          labelText="ComboBox Example"
          defaultItems={[
            { label: 'Pink', value: 'pink' },
            { label: 'Orange', value: 'orange' },
            { label: 'Purple', value: 'purple' },
          ]}
        />
      </TabPanel>
    </TabPanelsContainer>
  </TabsContainer>
);

export const WithDropdown = {
  render: WithDropdownTemplate,

  args: {
    ...Default.args,
  },

  parameters: { ...Default.parameters },
};

const StyledTabsContainer = styled(TabsContainer)`
  [data-testid='tabsWrapper'] {
    overflow-x: visible;
  }
`;

const StyledButton = styled(Button)`
  margin-inline: 10px;
`;

const CustomButton = styled.button`
  height: 48px;
  padding: 0px 25px;
  background-color: #8beafd;
  border-radius: 100px;
  font-weight: 900;
  font-size: 24px;
  line-height: 32px;
  color: #163555;
`;

export const CustomTabExample: StoryObj<TabsProps> = {
  render: args => (
    <StyledTabsContainer>
      <Tabs aria-label="Sample Tabs" {...args}>
        <Tab>Default Tab</Tab>
        <CustomTab>
          <StyledButton>
            <span>Magma Button</span>
          </StyledButton>
        </CustomTab>
        <CustomTab>
          <CustomButton>FAQ</CustomButton>
        </CustomTab>
      </Tabs>
      <TabPanelsContainer>
        <TabPanel>
          <div>Page 1</div>
        </TabPanel>
        <TabPanel>
          <div>Page 2</div>
        </TabPanel>
        <TabPanel>
          <div>Page 3</div>
        </TabPanel>
      </TabPanelsContainer>
    </StyledTabsContainer>
  ),
};
