import React from 'react';

import { render, fireEvent, act } from '@testing-library/react';

import { Tab } from './Tab';
import { TabPanel } from './TabPanel';
import { TabPanelsContainer } from './TabPanelsContainer';
import { TabsContainer, TabsContainerContext } from './TabsContainer';
import { tabsFitFullWidth } from './utils';
import { axe } from '../../../axe-helper';
import { magma } from '../../theme/magma';

import { Tabs } from '.';

describe('Tabs', () => {
  it('should determine whether every tab can fit at an equal width', () => {
    expect(tabsFitFullWidth(602, [100, 200, 150], 1)).toBe(true);
    expect(tabsFitFullWidth(600, [100, 200, 150], 1)).toBe(false);
    expect(tabsFitFullWidth(300, [], 1)).toBe(true);
  });

  it('should correctly apply the testId', () => {
    const testId = 'test-id';

    const { getByTestId } = render(
      <TabsContainerContext.Provider value={{ activeTabIndex: 1 }}>
        <Tabs testId={testId}>
          <Tab>Tab Text</Tab>
        </Tabs>
      </TabsContainerContext.Provider>
    );

    expect(getByTestId(testId)).toBeInTheDocument();
  });

  it('should render the children tabs', () => {
    const { container, getByText } = render(
      <TabsContainerContext.Provider value={{ activeTabIndex: 1 }}>
        <Tabs>
          <Tab>Tab 1</Tab>
          <Tab>Tab 2</Tab>
        </Tabs>
      </TabsContainerContext.Provider>
    );

    expect(getByText('Tab 1')).toBeInTheDocument();
    expect(getByText('Tab 2')).toBeInTheDocument();
    expect(getByText('Tab 1')).toHaveStyleRule(
      'padding',
      `${magma.spaceScale.spacing04} ${magma.spaceScale.spacing05}`
    );
    expect(getByText('Tab 1')).toHaveStyleRule('height', 'auto');
    expect(getByText('Tab 1')).toHaveStyleRule('align-items', 'flex-start');
    expect(getByText('Tab 1')).toHaveStyleRule('justify-content', 'flex-start');
    expect(getByText('Tab 1')).toHaveStyleRule('text-align', 'left');
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'gap',
      '1px'
    );
  });

  it('should render a custom wrapped tab', () => {
    // eslint-disable-next-line react/prop-types
    const OptionalTab = ({ toggle, tabProps }) => {
      return toggle ? <Tab {...tabProps}>Hello There</Tab> : null;
    };

    const { getByText, getAllByText } = render(
      <TabsContainer activeIndex={0}>
        <Tabs>
          <Tab>Main page</Tab>
          <OptionalTab toggle />
          <div>
            <Tab>FAQ</Tab>
          </div>
        </Tabs>

        <TabPanelsContainer>
          <TabPanel>
            <div>Main page</div>
          </TabPanel>
          <TabPanel>
            <div>Optional</div>
          </TabPanel>
          <TabPanel>
            <div>FAQ</div>
          </TabPanel>
        </TabPanelsContainer>
      </TabsContainer>
    );

    const renderedOptionalTab = getByText('Hello There');

    expect(renderedOptionalTab).toBeInTheDocument();

    fireEvent.click(renderedOptionalTab);

    expect(getAllByText('Optional')[0]).toBeInTheDocument();
  });

  it('should render the tabs horizontally', () => {
    const testId = 'test-id';

    const { getByTestId, getAllByTestId, container } = render(
      <TabsContainerContext.Provider value={{ activeTabIndex: 1 }}>
        <Tabs testId={testId} orientation="horizontal" aria-label="Tabs">
          <Tab>Tab 1</Tab>
          <Tab>Tab 2</Tab>
        </Tabs>
      </TabsContainerContext.Provider>
    );

    const tabsContainer = getByTestId(testId);
    expect(tabsContainer).toHaveAttribute('orientation', 'horizontal');
    expect(tabsContainer).toHaveStyleRule('width', '100%');
    expect(tabsContainer).toHaveStyleRule(
      'border-bottom',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(container.querySelector("[role='tablist']")).toHaveAttribute(
      'aria-label',
      'Tabs, use the right and left arrow keys to activate other tabs'
    );
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'transform',
      'translateY(1px)'
    );
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('padding-bottom', '1px');
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('margin-bottom', '-1px');
    expect(getAllByTestId('tabContainer')[0]).toHaveStyleRule('height', '100%');
    expect(getAllByTestId('tabContainer')[0]).toHaveStyleRule(
      'max-width',
      'none'
    );
  });

  it('should render the tabs vertically', () => {
    const testId = 'test-id';

    const { getByTestId, getAllByTestId, getByText, container } = render(
      <TabsContainerContext.Provider value={{ activeTabIndex: 1 }}>
        <Tabs testId={testId} orientation="vertical" aria-label="Tabs">
          <Tab>Tab 1</Tab>
          <Tab>Tab 2</Tab>
        </Tabs>
      </TabsContainerContext.Provider>
    );

    const tabsContainer = getByTestId(testId);

    expect(tabsContainer).toHaveAttribute('orientation', 'vertical');
    expect(tabsContainer).toHaveStyleRule('width', 'auto');
    expect(tabsContainer).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(container.querySelector("[role='tablist']")).toHaveAttribute(
      'aria-label',
      'Tabs, use the down and up arrow keys to activate other tabs'
    );
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'transform',
      'translateX(-1px)'
    );
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'gap',
      '1px'
    );
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'width',
      '100%'
    );
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('padding-left', '1px');
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('margin-left', '-1px');
    expect(getAllByTestId('tabContainer')[0]).toHaveStyleRule('height', 'auto');
    expect(getAllByTestId('tabContainer')[0]).toHaveStyleRule(
      'max-width',
      'none'
    );
    expect(getByText('Tab 1')).toHaveStyleRule(
      'padding',
      `${magma.spaceScale.spacing04} ${magma.spaceScale.spacing05}`
    );
  });

  it('should optionally render dividers between vertical tabs', () => {
    const { container, rerender } = render(
      <Tabs hasTabDividers orientation="vertical">
        <Tab>Tab 1</Tab>
        <Tab>Tab 2</Tab>
      </Tabs>
    );

    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'gap',
      '0'
    );
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'border-bottom',
      `1px solid ${magma.colors.neutral200}`,
      { target: '>li:not(:last-of-type)' }
    );

    rerender(
      <Tabs hasTabDividers isInverse orientation="vertical">
        <Tab>Tab 1</Tab>
        <Tab>Tab 2</Tab>
      </Tabs>
    );

    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'border-bottom',
      `1px solid ${magma.colors.neutral800}`,
      { target: '>li:not(:last-of-type)' }
    );
  });

  it('should ignore tab dividers in horizontal tabs', () => {
    const { container } = render(
      <Tabs hasTabDividers orientation="horizontal">
        <Tab>Tab 1</Tab>
        <Tab>Tab 2</Tab>
      </Tabs>
    );

    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'gap',
      '1px'
    );
    expect(container.querySelector("[role='tablist']")).not.toHaveStyleRule(
      'border-bottom',
      expect.anything(),
      { target: '>li:not(:last-of-type)' }
    );
  });

  it('should move or hide the divider border', () => {
    const testId = 'test-id';
    const { container, getByTestId, rerender } = render(
      <Tabs testId={testId} borderPosition="top">
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toHaveStyleRule(
      'border-top',
      `1px solid ${magma.colors.neutral200}`
    );

    rerender(
      <Tabs
        testId={testId}
        borderPosition="right"
        orientation="vertical"
        isInverse
      >
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toHaveStyleRule(
      'border-right',
      `1px solid ${magma.colors.neutral800}`
    );

    rerender(
      <Tabs testId={testId} hasBorder={false}>
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toHaveStyleRule('border-bottom', '0');
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'transform',
      'none'
    );
  });

  it('should render scroll buttons if orientation horizontal', () => {
    const { getByTestId } = render(
      <TabsContainerContext.Provider value={{ activeTabIndex: 1 }}>
        <Tabs orientation="horizontal">
          <Tab>Tab 1</Tab>
        </Tabs>
      </TabsContainerContext.Provider>
    );
    expect(getByTestId('buttonNext')).toBeDefined();
    expect(getByTestId('buttonPrev')).toBeDefined();
    expect(getByTestId('buttonPrev')).toHaveStyleRule('width', '40px');
    expect(getByTestId('buttonNext')).toHaveStyleRule('width', '40px');
    expect(getByTestId('buttonPrev')).toHaveStyleRule('bottom', '-1px');
    expect(getByTestId('buttonNext')).toHaveStyleRule('bottom', '-1px');
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'border-bottom',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'border-bottom',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'color',
      magma.colors.brand.navy
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'color',
      magma.colors.brand.navy
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'background',
      magma.colors.neutral0
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'background',
      magma.colors.neutral0
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'background',
      magma.colors.neutral150,
      { target: ':hover' }
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'background',
      magma.colors.neutral150,
      { target: ':hover' }
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'border-right',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral200}`
    );
  });

  it('should size vertical scroll buttons to 40 pixels high', () => {
    const { getByTestId, rerender } = render(
      <Tabs orientation="vertical">
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByTestId('buttonPrev')).toHaveStyleRule('height', '40px');
    expect(getByTestId('buttonNext')).toHaveStyleRule('height', '40px');
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'width',
      'calc(100% + 1px)'
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'width',
      'calc(100% + 1px)'
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule('left', '-1px');
    expect(getByTestId('buttonNext')).toHaveStyleRule('left', '-1px');
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'border-bottom',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule('border-right', '0');
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'border-top',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral200}`
    );

    rerender(
      <Tabs borderPosition="right" orientation="vertical">
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByTestId('buttonPrev')).toHaveStyleRule('left', '0');
    expect(getByTestId('buttonNext')).toHaveStyleRule('left', '0');
    expect(getByTestId('buttonPrev')).toHaveStyleRule('right', '-1px');
    expect(getByTestId('buttonNext')).toHaveStyleRule('right', '-1px');
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'border-right',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'border-right',
      `1px solid ${magma.colors.neutral200}`
    );
  });

  it('should render tabs with textTransform prop', () => {
    const { getByText, rerender } = render(
      <TabsContainerContext.Provider value={{ activeTabIndex: 1 }}>
        <Tabs>
          <Tab>Tab 1</Tab>
          <Tab>Tab 2</Tab>
        </Tabs>
      </TabsContainerContext.Provider>
    );

    expect(getByText('Tab 1')).toBeInTheDocument();
    expect(getByText('Tab 2')).toBeInTheDocument();
    expect(getByText('Tab 1')).toHaveStyleRule('text-transform', 'none');

    rerender(
      <Tabs textTransform="uppercase">
        <Tab>Tab 1</Tab>
        <Tab>Tab 2</Tab>
      </Tabs>
    );

    expect(getByText('Tab 1')).toHaveStyleRule('text-transform', 'uppercase');
  });

  it('should render centered tabs', () => {
    const { container } = render(
      <Tabs alignment="center">
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'justify-content',
      'center'
    );
  });

  it('should render right-aligned tabs', () => {
    const { container } = render(
      <Tabs alignment="right">
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'justify-content',
      'flex-end'
    );
  });

  it('should render tabs with passed in background color', () => {
    const testId = 'test-id';
    const bgColor = '#FF0000';
    const { getByTestId } = render(
      <Tabs testId={testId} backgroundColor={bgColor}>
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByTestId(testId)).toHaveStyleRule('background-color', bgColor);
  });

  it('should render full width tabs with the correct style', () => {
    const { getByText } = render(
      <Tabs isFullWidth>
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByText('Tab 1').parentElement).toHaveStyleRule(
      'flex-shrink',
      '1'
    );
    expect(getByText('Tab 1').parentElement).toHaveStyleRule(
      'max-width',
      '100%'
    );
  });

  it('should render default active tab styles', () => {
    const { getByText, getByTestId } = render(
      <TabsContainer activeIndex={0}>
        <Tabs>
          <Tab testId="active-tab">Tab 1</Tab>
          <Tab testId="inactive-tab">Tab 2</Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(getByText('Tab 1').parentElement).toHaveStyleRule('bottom', '0', {
      target: ':after',
    });
    expect(getByText('Tab 1').parentElement).toHaveStyleRule('height', '3px', {
      target: ':after',
    });
    expect(getByText('Tab 1').parentElement).toHaveStyleRule('z-index', '1', {
      target: ':after',
    });
    expect(getByText('Tab 1').parentElement).toHaveStyleRule(
      'transition',
      'none',
      { target: ':after' }
    );
    expect(getByText('Tab 1').parentElement).toHaveStyleRule(
      'background',
      magma.colors.brand.oceanBlue,
      { target: ':after' }
    );
    expect(getByText('Tab 1').parentElement).toHaveStyleRule(
      'border-radius',
      '0',
      { target: ':after' }
    );
    expect(getByTestId('active-tab')).toHaveStyleRule(
      'color',
      magma.colors.brand.navy
    );
    expect(getByTestId('active-tab')).toHaveStyleRule('font-weight', '700');
    expect(getByTestId('inactive-tab')).toHaveStyleRule(
      'color',
      magma.colors.neutral700
    );
    expect(getByTestId('inactive-tab')).toHaveStyleRule('font-weight', '400');
    expect(getByTestId('inactive-tab')).toHaveStyleRule(
      'background-color',
      magma.colors.neutral150,
      { target: ':hover' }
    );
    expect(getByText('Tab 2').parentElement).toHaveStyleRule(
      'background',
      magma.colors.neutral500,
      { target: ':after' }
    );
    expect(getByText('Tab 2').parentElement).toHaveStyleRule(
      'background-color',
      magma.colors.neutral150,
      { target: ':hover' }
    );
    expect(getByText('Tab 2').parentElement).toHaveStyleRule('opacity', '1', {
      target: ':hover:after',
    });
    expect(getByText('Tab 2').parentElement).toHaveStyleRule(
      'transition',
      'none',
      { target: ':after' }
    );
    expect(getByTestId('inactive-tab')).toHaveStyleRule(
      'color',
      magma.colors.brand.navy,
      { target: ':hover' }
    );
  });

  it('should render active tab styles for top border position', () => {
    const { container, getByTestId, getByText } = render(
      <TabsContainer activeIndex={0}>
        <Tabs borderPosition="top">
          <Tab>Tab 1</Tab>
          <Tab>Tab 2</Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(getByText('Tab 1').parentElement).toHaveStyleRule('bottom', 'auto', {
      target: ':after',
    });
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'transform',
      'translateY(-1px)'
    );
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('padding-top', '1px');
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('margin-top', '-1px');
  });

  it('should render active tab styles for right border position', () => {
    const { container, getByTestId, getByText } = render(
      <TabsContainer activeIndex={0}>
        <Tabs borderPosition="right" orientation="vertical">
          <Tab>Tab 1</Tab>
          <Tab>Tab 2</Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(getByText('Tab 1').parentElement).toHaveStyleRule('left', 'auto', {
      target: ':after',
    });
    expect(container.querySelector("[role='tablist']")).toHaveStyleRule(
      'transform',
      'translateX(1px)'
    );
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('padding-right', '1px');
    expect(getByTestId('tabsWrapper')).toHaveStyleRule('margin-right', '-1px');
  });

  it('should render active tab styles for vertical tabs', () => {
    const { getByText } = render(
      <TabsContainer activeIndex={0}>
        <Tabs orientation="vertical">
          <Tab>Tab 1</Tab>
          <Tab>Tab 2</Tab>
        </Tabs>
      </TabsContainer>
    );

    expect(getByText('Tab 1').parentElement).toHaveStyleRule('bottom', '0', {
      target: ':after',
    });
    expect(getByText('Tab 1').parentElement).toHaveStyleRule('width', '3px', {
      target: ':after',
    });
  });

  it('should render the inverse tabs with the correct styles', () => {
    const { getByText, getByTestId } = render(
      <Tabs isInverse>
        <Tab>Tab 1</Tab>
        <Tab>Tab 2</Tab>
      </Tabs>
    );

    expect(getByText('Tab 1').parentElement).toHaveStyleRule(
      'background',
      magma.colors.brand.skyBlue,
      {
        target: ':after',
      }
    );
    expect(getByText('Tab 1').parentElement).toHaveStyleRule('height', '2px', {
      target: ':after',
    });
    expect(getByText('Tab 1')).toHaveStyleRule('font-weight', '600');
    expect(getByText('Tab 2').parentElement).toHaveStyleRule(
      'background',
      magma.colors.neutral600,
      { target: ':after' }
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'color',
      magma.colors.neutral0
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'color',
      magma.colors.neutral0
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'background',
      magma.colors.neutral1100
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'background',
      magma.colors.neutral1100
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'background',
      magma.colors.neutral900,
      { target: ':hover' }
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'background',
      magma.colors.neutral900,
      { target: ':hover' }
    );
    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'border-right',
      `1px solid ${magma.colors.neutral800}`
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral800}`
    );
  });

  it('should inset the scroll button focus outline so it is not clipped', () => {
    const { getByTestId } = render(
      <Tabs>
        <Tab>Tab 1</Tab>
      </Tabs>
    );

    expect(getByTestId('buttonPrev')).toHaveStyleRule(
      'outline-offset',
      '-2px',
      {
        target: ':focus',
      }
    );
    expect(getByTestId('buttonNext')).toHaveStyleRule(
      'outline-offset',
      '-2px',
      {
        target: ':focus',
      }
    );
  });

  it('should change panels on tab button click', () => {
    const { getAllByText, queryByText } = render(
      <TabsContainer activeIndex={0}>
        <Tabs testId={'dd'} orientation="horizontal">
          <Tab>This is tab 1</Tab>
          <Tab>This is tab 2</Tab>
          <Tab>This is tab 3</Tab>
        </Tabs>

        <TabPanelsContainer>
          <TabPanel>Tab 1 Info</TabPanel>
          <TabPanel>Tab 2 Info</TabPanel>
          <TabPanel>Tab 3 Info</TabPanel>
        </TabPanelsContainer>
      </TabsContainer>
    );

    expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
    expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();

    fireEvent.click(getAllByText('This is tab 2')[0], {
      target: { scrollIntoView: jest.fn() },
    });

    expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
    expect(getAllByText('Tab 2 Info')[0]).toBeVisible();
  });

  it('should not change the panel on clicking a disabled tab', () => {
    const { getByText, queryByText } = render(
      <TabsContainer activeIndex={0}>
        <Tabs testId={'dd'} orientation="horizontal">
          <Tab>This is tab 1</Tab>
          <Tab disabled>This is tab 2</Tab>
          <Tab>This is tab 3</Tab>
        </Tabs>

        <TabPanelsContainer>
          <TabPanel>Tab 1 Info</TabPanel>
          <TabPanel>Tab 2 Info</TabPanel>
          <TabPanel>Tab 3 Info</TabPanel>
        </TabPanelsContainer>
      </TabsContainer>
    );

    expect(getByText('Tab 1 Info')).toBeVisible();
    expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();

    fireEvent.click(getByText('This is tab 2').parentElement, {
      target: {
        scrollIntoView: jest.fn(),
      },
    });

    expect(queryByText('Tab 1 Info')).toBeInTheDocument();
    expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
  });

  it('should call passed in onChange function when tab panel is changed', () => {
    const onChange = jest.fn();
    const { getByText } = render(
      <TabsContainer activeIndex={0}>
        <Tabs testId={'dd'} orientation="horizontal" onChange={onChange}>
          <Tab>This is tab 1</Tab>
          <Tab>This is tab 2</Tab>
          <Tab>This is tab 3</Tab>
        </Tabs>

        <TabPanelsContainer>
          <TabPanel>Tab 1 Info</TabPanel>
          <TabPanel>Tab 2 Info</TabPanel>
          <TabPanel>Tab 3 Info</TabPanel>
        </TabPanelsContainer>
      </TabsContainer>
    );

    fireEvent.click(getByText('This is tab 2'), {
      target: { scrollIntoView: jest.fn() },
    });

    expect(onChange).toHaveBeenCalled();
  });

  it('should render a tab with a wrapper around it', () => {
    const { getByTestId } = render(
      <Tabs>
        <div>
          <Tab testId="testTab">Test Tab</Tab>
        </div>
      </Tabs>
    );

    expect(getByTestId('testTab')).toBeInTheDocument();
  });

  describe('Keyboard Navigation', () => {
    it('ArrowRight', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={0}>
          <Tabs>
            <Tab>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getByText('Tab 1 Info')).toBeVisible();
      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 1'), {
        key: 'ArrowRight',
      });

      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 2 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 2'));

      fireEvent.keyDown(getByText('This is tab 2'), {
        key: 'ArrowRight',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 3'));

      fireEvent.keyDown(getByText('This is tab 3'), {
        key: 'ArrowRight',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 3'));
    });

    it('ArrowLeft', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={2}>
          <Tabs>
            <Tab>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getByText('Tab 3 Info')).toBeVisible();
      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 3'), {
        key: 'ArrowLeft',
      });

      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 2 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 2'));

      fireEvent.keyDown(getByText('This is tab 2'), {
        key: 'ArrowLeft',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 1'));

      fireEvent.keyDown(getByText('This is tab 1'), {
        key: 'ArrowLeft',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 1'));
    });

    it('ArrowDown', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={0}>
          <Tabs orientation="vertical">
            <Tab>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getByText('Tab 1 Info')).toBeVisible();
      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 1'), {
        key: 'ArrowDown',
      });

      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 2 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 2'));

      fireEvent.keyDown(getByText('This is tab 2'), {
        key: 'ArrowDown',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 3'));

      fireEvent.keyDown(getByText('This is tab 3'), {
        key: 'ArrowDown',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 3'));
    });

    it('ArrowUp', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={2}>
          <Tabs orientation="vertical">
            <Tab>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 3'), {
        key: 'ArrowUp',
      });

      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 2 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 2'));

      fireEvent.keyDown(getByText('This is tab 2'), {
        key: 'ArrowUp',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 1'));

      fireEvent.keyDown(getByText('This is tab 1'), {
        key: 'ArrowUp',
      });

      expect(queryByText('Tab 2 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 1'));
    });

    it('Home', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={2}>
          <Tabs>
            <Tab>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getByText('Tab 3 Info')).toBeVisible();
      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 3'), {
        key: 'Home',
      });

      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 1'));
    });

    it('End', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={0}>
          <Tabs>
            <Tab>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 1'), {
        key: 'End',
      });

      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getByText('This is tab 3'));
    });

    it('ArrowRight with disabled', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={0}>
          <Tabs>
            <Tab>This is tab 1</Tab>
            <Tab disabled>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 1'), {
        key: 'ArrowRight',
      });

      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getAllByText('This is tab 3')[0]);
    });

    it('ArrowLeft with disabled', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={2}>
          <Tabs>
            <Tab>This is tab 1</Tab>
            <Tab disabled>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getByText('This is tab 3'), {
        key: 'ArrowLeft',
      });

      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getAllByText('This is tab 1')[0]);
    });

    it('ArrowDown with disabled', () => {
      const { getAllByText, queryByText } = render(
        <TabsContainer activeIndex={0}>
          <Tabs orientation="vertical">
            <Tab>This is tab 1</Tab>
            <Tab disabled>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getAllByText('This is tab 1')[0], {
        key: 'ArrowDown',
      });

      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getAllByText('This is tab 3')[0]);
    });

    it('ArrowUp with disabled', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={2}>
          <Tabs orientation="vertical">
            <Tab>This is tab 1</Tab>
            <Tab disabled>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getAllByText('This is tab 3')[0], {
        key: 'ArrowUp',
      });

      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getAllByText('This is tab 1')[0]);
    });

    it('Home with first element disabled', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={2}>
          <Tabs>
            <Tab disabled>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 3 Info')[0]).toBeVisible();
      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getAllByText('This is tab 3')[0], {
        key: 'Home',
      });

      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 2 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getAllByText('This is tab 2')[0]);
    });

    it('End with last element disabled', () => {
      const { getByText, getAllByText, queryByText } = render(
        <TabsContainer activeIndex={0}>
          <Tabs>
            <Tab>This is tab 1</Tab>
            <Tab>This is tab 2</Tab>
            <Tab disabled>This is tab 3</Tab>
          </Tabs>

          <TabPanelsContainer>
            <TabPanel>Tab 1 Info</TabPanel>
            <TabPanel>Tab 2 Info</TabPanel>
            <TabPanel>Tab 3 Info</TabPanel>
          </TabPanelsContainer>
        </TabsContainer>
      );

      expect(getAllByText('Tab 1 Info')[0]).toBeVisible();
      expect(queryByText('Tab 3 Info')).not.toBeInTheDocument();

      fireEvent.keyDown(getAllByText('This is tab 1')[0], {
        key: 'End',
      });

      expect(queryByText('Tab 1 Info')).not.toBeInTheDocument();
      expect(getAllByText('Tab 2 Info')[0]).toBeVisible();
      expect(document.activeElement).toEqual(getAllByText('This is tab 2')[0]);
    });

    it('should call passed in onChange function when tab panel is changed by keyboard navigation', () => {
      const onChange = jest.fn();
      const { getByText } = render(
        <Tabs onChange={onChange}>
          <Tab>This is tab 1</Tab>
          <Tab>This is tab 2</Tab>
          <Tab>This is tab 3</Tab>
        </Tabs>
      );

      fireEvent.keyDown(getByText('This is tab 1'), {
        key: 'ArrowRight',
      });

      expect(onChange).toHaveBeenCalled();
      expect(onChange).toHaveBeenCalledWith(1);
    });
  });
});

describe('Test for accessibility', () => {
  it('Does not violate accessibility standards', async () => {
    const { container } = render(
      <TabsContainer activeIndex={0}>
        <Tabs testId={'dd'} orientation="horizontal">
          <Tab>This is tab 1</Tab>
          <Tab>This is tab 2</Tab>
          <Tab>This is tab 3</Tab>
        </Tabs>

        <TabPanelsContainer>
          <TabPanel>Tab 1 Info</TabPanel>
          <TabPanel>Tab 2 Info</TabPanel>
          <TabPanel>Tab 3 Info</TabPanel>
        </TabPanelsContainer>
      </TabsContainer>
    );

    const result = await axe(container.innerHTML, {
      rules: { listitem: { enabled: false } },
    });
    expect(result).toHaveNoViolations();
  });
});
