import React from 'react';

import { render, fireEvent, act } from '@testing-library/react';
import { CheckIcon } from 'react-magma-icons';

import { Tab } from './Tab';
import { TabPanel } from './TabPanel';
import { TabPanelsContainer } from './TabPanelsContainer';
import { TabsContainer } from './TabsContainer';
import { axe } from '../../../axe-helper';
import { magma } from '../../theme/magma';

import { Tabs } from '.';

describe('Tab', () => {
  it('Should correctly apply the testId', () => {
    const testId = 'test-id';

    const { getByTestId } = render(
      <Tabs>
        <Tab testId={testId}>Tab Text</Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toBeInTheDocument();
  });

  it('should apply the aria-label', () => {
    const ariaLabel = 'Tab aria label';
    const { getByLabelText } = render(
      <Tabs>
        <Tab aria-label={ariaLabel}>Tab Text</Tab>
      </Tabs>
    );

    expect(getByLabelText(ariaLabel)).toBeInTheDocument();
  });

  it('should render children', () => {
    const testId = 'test-id';

    const { getByText } = render(
      <Tabs>
        <Tab testId={testId}>Test</Tab>
      </Tabs>
    );
    expect(getByText('Test')).toBeInTheDocument();
  });

  it('should have aria-selected attribute if tab is active', () => {
    const testId = 'testId';
    const { getByTestId, rerender } = render(
      <TabsContainer activeIndex={0}>
        <Tabs>
          <Tab testId={testId}>Tab Text</Tab>
        </Tabs>
      </TabsContainer>
    );
    const component = getByTestId(testId);

    expect(component).toHaveAttribute('aria-selected', 'true');

    rerender(
      <TabsContainer activeIndex={1}>
        <Tabs>
          <Tab testId={testId}>Tab Text</Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(component).toHaveAttribute('aria-selected', 'false');
  });

  it('should be disabled', () => {
    const testId = 'test-id';

    const { getByTestId, rerender } = render(
      <TabsContainer activeIndex={1}>
        <Tabs>
          <Tab testId={testId} disabled>
            Tab Text
          </Tab>
        </Tabs>
      </TabsContainer>
    );
    const component = getByTestId(testId);

    expect(component).toHaveProperty('disabled', true);
    expect(component).toBeDisabled();
    expect(component).toHaveStyleRule('color', magma.colors.neutral500);
    expect(component).toHaveStyleRule('font-weight', '400');
    expect(getByTestId('tabContainer')).toHaveStyleRule(
      'cursor',
      'not-allowed'
    );

    rerender(
      <TabsContainer activeIndex={1}>
        <Tabs>
          <Tab testId={testId} disabled={false}>
            Tab Text
          </Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(component).toHaveProperty('disabled', false);
    expect(component).not.toBeDisabled();
    expect(getByTestId('tabContainer')).toHaveStyleRule('cursor', 'pointer');
  });

  it('should render icon', () => {
    const icon = <CheckIcon size={18} />;
    const { container } = render(
      <Tabs>
        <Tab icon={icon}>Tab With Icon</Tab>
      </Tabs>
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('span')).toBeInTheDocument();
  });

  it('should render an icon only tab', () => {
    const icon = <CheckIcon testId="icon" />;
    const { getByTestId } = render(
      <Tabs>
        <Tab icon={icon} />
      </Tabs>
    );

    expect(getByTestId('icon')).toBeInTheDocument();
  });

  it('should render inverse tab states with the correct styles', () => {
    const { getByTestId } = render(
      <TabsContainer activeIndex={0}>
        <Tabs isInverse>
          <Tab testId="active-tab">Active inverse tab</Tab>
          <Tab testId="inactive-tab">Inactive inverse tab</Tab>
          <Tab testId="disabled-tab" disabled>
            Disabled inverse tab
          </Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(getByTestId('active-tab')).toHaveStyleRule(
      'color',
      magma.colors.neutral0
    );
    expect(getByTestId('active-tab')).toHaveStyleRule('font-weight', '600');
    expect(getByTestId('inactive-tab')).toHaveStyleRule(
      'color',
      magma.colors.neutral500
    );
    expect(getByTestId('inactive-tab')).toHaveStyleRule(
      'background-color',
      magma.colors.neutral900,
      { target: ':hover' }
    );
    expect(getByTestId('inactive-tab')).toHaveStyleRule('font-weight', '400');
    expect(getByTestId('disabled-tab')).toHaveStyleRule(
      'color',
      magma.colors.neutral600
    );
  });

  it('should render a vertical tab with the correct styles', () => {
    const testId = 'test-id';

    const { getByTestId } = render(
      <Tabs orientation="vertical">
        <Tab testId={testId}>Vertical Tab</Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toHaveStyleRule('align-items', 'center');
    expect(getByTestId(testId)).toHaveStyleRule('height', 'auto');
    expect(getByTestId(testId)).toHaveStyleRule('min-height', '40px');
    expect(getByTestId(testId)).toHaveStyleRule(
      'padding',
      `${magma.spaceScale.spacing03} ${magma.spaceScale.spacing05}`
    );
    expect(getByTestId(testId)).toHaveStyleRule('text-align', 'left');
    expect(getByTestId(testId)).toHaveStyleRule('width', '100%');
  });

  it('should align a vertical tab icon with the first line of text', () => {
    const testId = 'test-id';

    const { getByTestId } = render(
      <Tabs iconPosition="left" orientation="vertical">
        <Tab testId={testId} icon={<CheckIcon size={18} />}>
          A long vertical tab label that wraps onto another line
        </Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toHaveStyleRule('align-items', 'flex-start');
  });

  it('should render a fullWidth tab with the correct styles', () => {
    const testId = 'test-id';

    const { getByTestId } = render(
      <Tabs isFullWidth>
        <Tab testId={testId}>Full Width Tab</Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toHaveStyleRule('flex-shrink', '1');
  });

  it('should show icon in top position', () => {
    const testId = 'test-id';

    const icon = <CheckIcon size={18} />;
    const { container, getByTestId, rerender } = render(
      <Tabs iconPosition="top">
        <Tab testId={testId} icon={icon}>
          Tab
        </Tab>
      </Tabs>
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('span')).toHaveStyleRule(
      'margin',
      `0 0 ${magma.spaceScale.spacing02}`
    );
    expect(getByTestId(testId)).toHaveStyleRule('flex-direction', 'column');
    expect(getByTestId(testId)).toHaveStyleRule('align-items', 'center');
    expect(getByTestId(testId)).toHaveStyleRule('height', 'auto');

    rerender(
      <Tabs iconPosition="left">
        <Tab testId={testId} icon={icon}>
          Tab
        </Tab>
      </Tabs>
    );

    expect(container.querySelector('span')).toHaveStyleRule(
      'margin',
      `0 ${magma.spaceScale.spacing03} 0 0`
    );
    expect(getByTestId(testId)).not.toHaveStyleRule('flex-direction', 'column');
    expect(getByTestId(testId)).toHaveStyleRule('height', '40px');
    expect(getByTestId(testId)).toHaveStyleRule(
      'padding',
      `0 ${magma.spaceScale.spacing03}`
    );
  });

  it('should show icon in left position', () => {
    const testId = 'test-id';

    const icon = <CheckIcon size={18} />;
    const { container, getByTestId } = render(
      <Tabs iconPosition="left">
        <Tab testId={testId} icon={icon}>
          Tab
        </Tab>
      </Tabs>
    );

    expect(container.querySelector('span')).toHaveStyleRule(
      'margin',
      `0 ${magma.spaceScale.spacing03} 0 0`
    );
    expect(getByTestId(testId)).not.toHaveStyleRule('flex-direction', 'column');
    expect(getByTestId(testId)).toHaveStyleRule('height', '40px');
  });
});

it('should show icon in bottom position', () => {
  const testId = 'test-id';

  const icon = <CheckIcon size={18} />;
  const { container, getByTestId } = render(
    <Tabs iconPosition="bottom">
      <Tab testId={testId} icon={icon}>
        Tab
      </Tab>
    </Tabs>
  );
  expect(container.querySelector('span')).toHaveStyleRule(
    'margin',
    `${magma.spaceScale.spacing02} 0 0`
  );
  expect(getByTestId(testId)).toHaveStyleRule(
    'flex-direction',
    'column-reverse'
  );
});

it('should show icon in right position', () => {
  const testId = 'test-id';

  const icon = <CheckIcon size={18} />;
  const { container, getByTestId } = render(
    <Tabs iconPosition="right">
      <Tab testId={testId} icon={icon}>
        Tab
      </Tab>
    </Tabs>
  );

  expect(container.querySelector('span')).toHaveStyleRule(
    'margin',
    `0 0 0 ${magma.spaceScale.spacing03}`
  );
  expect(getByTestId(testId)).toHaveStyleRule('flex-direction', 'row-reverse');
});

it('should show fire a custom onClick event', () => {
  const testId = 'test-id';
  const customOnClick = jest.fn();

  const { getByTestId } = render(
    <Tabs>
      <Tab testId={testId} onClick={customOnClick}>
        Tab
      </Tab>
    </Tabs>
  );

  fireEvent.click(getByTestId(testId));
  expect(customOnClick).toHaveBeenCalled();
});

describe('generated aria-controls', () => {
  it.each([false, true])(
    'should omit references while external content changes (unstyled=%s)',
    unstyled => {
      function Example() {
        const [activeIndex, setActiveIndex] = React.useState(0);

        return (
          <>
            <TabsContainer activeIndex={activeIndex}>
              <Tabs onChange={setActiveIndex}>
                <Tab unstyled={unstyled}>
                  {unstyled ? <button>First tab</button> : 'First tab'}
                </Tab>
                <Tab unstyled={unstyled}>
                  {unstyled ? <button>Second tab</button> : 'Second tab'}
                </Tab>
              </Tabs>
            </TabsContainer>
            <form aria-label="External content">
              {activeIndex === 0 ? 'First form' : 'Second form'}
            </form>
          </>
        );
      }

      const { getAllByRole, getByRole } = render(<Example />);
      const tabs = getAllByRole('tab');

      expect(getByRole('form')).toHaveTextContent('First form');
      tabs.forEach(tab => expect(tab).not.toHaveAttribute('aria-controls'));

      fireEvent.click(tabs[1]);

      expect(getByRole('form')).toHaveTextContent('Second form');
      tabs.forEach(tab => expect(tab).not.toHaveAttribute('aria-controls'));

      fireEvent.click(tabs[0]);

      expect(getByRole('form')).toHaveTextContent('First form');
      tabs.forEach(tab => expect(tab).not.toHaveAttribute('aria-controls'));
    }
  );

  it.each([false, true])(
    'should reference only the active mounted panel after switching (unstyled=%s)',
    unstyled => {
      const { getAllByRole, getByRole } = render(
        <TabsContainer>
          <Tabs>
            <Tab unstyled={unstyled}>
              {unstyled ? <button>First tab</button> : 'First tab'}
            </Tab>
            <Tab unstyled={unstyled}>
              {unstyled ? <button>Second tab</button> : 'Second tab'}
            </Tab>
          </Tabs>
          <TabPanelsContainer>
            <TabPanel>First panel</TabPanel>
            <TabPanel>Second panel</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );
      const tabs = getAllByRole('tab');

      expect(tabs[0]).toHaveAttribute(
        'aria-controls',
        getByRole('tabpanel').id
      );
      expect(tabs[1]).not.toHaveAttribute('aria-controls');

      fireEvent.click(tabs[1]);

      expect(getByRole('tabpanel')).toHaveTextContent('Second panel');
      expect(tabs[1]).toHaveAttribute(
        'aria-controls',
        getByRole('tabpanel').id
      );
      expect(tabs[0]).not.toHaveAttribute('aria-controls');
    }
  );

  it('should follow a panel added or removed after mount', () => {
    function Example({ hasPanel }) {
      return (
        <TabsContainer>
          <Tabs>
            <Tab>Tab</Tab>
          </Tabs>
          {hasPanel && (
            <TabPanelsContainer>
              <TabPanel>Panel</TabPanel>
            </TabPanelsContainer>
          )}
        </TabsContainer>
      );
    }

    const { getByRole, queryByRole, rerender } = render(
      <Example hasPanel={false} />
    );
    const tab = getByRole('tab');

    expect(tab).not.toHaveAttribute('aria-controls');

    rerender(<Example hasPanel />);

    expect(tab).toHaveAttribute('aria-controls', getByRole('tabpanel').id);

    rerender(<Example hasPanel={false} />);

    expect(queryByRole('tabpanel')).not.toBeInTheDocument();
    expect(tab).not.toHaveAttribute('aria-controls');
  });

  it.each(['custom-panel', undefined])(
    'should reference the actual panel id (id=%s)',
    id => {
      const { getByRole } = render(
        <TabsContainer>
          <Tabs>
            <Tab>Tab</Tab>
          </Tabs>
          <TabPanelsContainer>
            <TabPanel id={id}>Panel</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );
      const tab = getByRole('tab');
      const panel = getByRole('tabpanel');

      expect(panel).toHaveAttribute(
        'id',
        id ?? tab.id.replace(/^tab-/, 'tabpanel-')
      );
      expect(tab).toHaveAttribute('aria-controls', panel.id);
    }
  );

  it('should not report an Axe violation for a selected tab without a panel', async () => {
    const { container, getByRole } = render(
      <TabsContainer>
        <Tabs>
          <Tab>Tab</Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(getByRole('tab')).toHaveAttribute('aria-selected', 'true');
    expect(
      await axe(container, {
        rules: { listitem: { enabled: false } },
      })
    ).toHaveNoViolations();
  });

  it.each([false, true])(
    'should preserve explicit styled references in every selection state (hasPanel=%s)',
    hasPanel => {
      const { getAllByRole } = render(
        <TabsContainer>
          <Tabs>
            <Tab aria-controls="external-region">First tab</Tab>
            <Tab aria-controls="external-region">Second tab</Tab>
          </Tabs>
          {hasPanel && (
            <TabPanelsContainer>
              <TabPanel>First panel</TabPanel>
              <TabPanel>Second panel</TabPanel>
            </TabPanelsContainer>
          )}
          <div id="external-region">External content</div>
        </TabsContainer>
      );
      const tabs = getAllByRole('tab');

      tabs.forEach(tab =>
        expect(tab).toHaveAttribute('aria-controls', 'external-region')
      );

      fireEvent.click(tabs[1]);

      tabs.forEach(tab =>
        expect(tab).toHaveAttribute('aria-controls', 'external-region')
      );
    }
  );
});

describe('Test for accessibility', () => {
  it('Does not violate accessibility standards', async () => {
    const testId = 'test-id';
    const { container } = render(
      <TabsContainer>
        <Tabs>
          <Tab testId={testId}>Tab Text</Tab>
        </Tabs>
        <TabPanelsContainer>
          <TabPanel>Tab Content</TabPanel>
        </TabPanelsContainer>
      </TabsContainer>
    );

    return axe(container.innerHTML, {
      rules: { listitem: { enabled: false } },
    }).then(result => {
      return expect(result).toHaveNoViolations();
    });
  });

  it('should have all necessary accessibility attributes', () => {
    const testId = 'test-id';
    const { getAllByRole } = render(
      <TabsContainer>
        <Tabs>
          <Tab testId={testId}>Tab Text</Tab>
        </Tabs>
        <TabPanelsContainer>
          <TabPanel>Tab Content</TabPanel>
        </TabPanelsContainer>
      </TabsContainer>
    );

    const tab = getAllByRole('tab')[0];
    const panel = getAllByRole('tabpanel')[0];

    expect(tab).toHaveAttribute('role', 'tab');
    expect(tab).toHaveAttribute('aria-controls', panel.id);
    expect(tab).toHaveAttribute('id', tab.id);

    expect(panel).toHaveAttribute('aria-labelledby', tab.id);
    expect(panel).toHaveAttribute('role', 'tabpanel');
  });
});
