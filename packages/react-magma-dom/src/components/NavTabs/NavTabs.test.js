import React from 'react';

import { render } from '@testing-library/react';
import { CheckIcon } from 'react-magma-icons';

import { NavTab } from './NavTab';
import { axe } from '../../../axe-helper';
import { magma } from '../../theme/magma';

import { NavTabs } from '.';

describe('NavTabs', () => {
  beforeAll(() => {
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: jest.fn(),
    });
  });

  it('should find element by testId', () => {
    const testId = 'test-id';
    const { getByTestId } = render(<NavTabs testId={testId} />);

    expect(getByTestId(testId)).toBeInTheDocument();
    expect(getByTestId(testId)).toHaveStyleRule('border-bottom', '0');
  });

  it('should move or hide the divider border', () => {
    const testId = 'test-id';
    const { getByTestId, rerender } = render(
      <NavTabs testId={testId} borderPosition="top" hasBorder />
    );

    expect(getByTestId(testId)).toHaveStyleRule(
      'border-top',
      `1px solid ${magma.colors.neutral200}`
    );

    rerender(
      <NavTabs
        testId={testId}
        borderPosition="right"
        hasBorder
        orientation="vertical"
        isInverse
      />
    );

    expect(getByTestId(testId)).toHaveStyleRule(
      'border-right',
      `1px solid ${magma.colors.neutral800}`
    );

    rerender(<NavTabs testId={testId} hasBorder={false} />);

    expect(getByTestId(testId)).toHaveStyleRule('border-bottom', '0');
  });

  it('should render tab as passed in component', () => {
    const { getByText } = render(
      <NavTabs>
        <NavTab
          component={
            <a href="google.com" data-testid="child">
              Test Component
            </a>
          }
        />
      </NavTabs>
    );

    expect(getByText('Test Component')).toBeInTheDocument();
  });

  it('should render a tab with a component and an icon', () => {
    const { getByTestId } = render(
      <NavTabs>
        <NavTab
          component={<a href="google.com">Test Component</a>}
          icon={<CheckIcon testId="icon" />}
          testId="component"
        />
      </NavTabs>
    );

    expect(getByTestId('component')).toBeInTheDocument();
    expect(getByTestId('icon')).toBeInTheDocument();
  });

  it('should render a tab passed in component with role "tab"', () => {
    const { getByRole } = render(
      <NavTabs>
        <NavTab component={<a href="google.com">Test Component</a>} />
      </NavTabs>
    );

    expect(getByRole('tab', { name: 'Test Component' })).toBeInTheDocument();
  });

  it('should not pass the theme prop to a tab passed in component as a DOM attribute', () => {
    const { getByRole } = render(
      <NavTabs>
        <NavTab component={<a href="google.com">Test Component</a>} />
      </NavTabs>
    );

    expect(getByRole('tab', { name: 'Test Component' })).not.toHaveAttribute(
      'theme'
    );
  });

  it('should render centered tabs', () => {
    const { container } = render(
      <NavTabs alignment="center">
        <NavTab>Tab 1</NavTab>
      </NavTabs>
    );

    expect(container.querySelector('ul')).toHaveStyleRule(
      'justify-content',
      'center'
    );
  });

  it('should render right-aligned tabs', () => {
    const { container } = render(
      <NavTabs alignment="right">
        <NavTab>Tab 1</NavTab>
      </NavTabs>
    );

    expect(container.querySelector('ul')).toHaveStyleRule(
      'justify-content',
      'flex-end'
    );
  });

  it('should render navtabs with textTransform prop', () => {
    const { container, rerender } = render(
      <NavTabs>
        <NavTab>Tab 1</NavTab>
      </NavTabs>
    );

    expect(container.querySelector('a')).toHaveStyleRule(
      'text-transform',
      'none'
    );

    rerender(
      <NavTabs textTransform="uppercase">
        <NavTab>Tab 1</NavTab>
      </NavTabs>
    );

    expect(container.querySelector('a')).toHaveStyleRule(
      'text-transform',
      'uppercase'
    );
  });

  it('should show icon in top position', () => {
    const testId = 'test-id';

    const icon = <CheckIcon size={18} />;
    const { container, getByTestId, rerender } = render(
      <NavTabs iconPosition="top">
        <NavTab testId={testId} icon={icon}>
          Tab
        </NavTab>
      </NavTabs>
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('span')).toHaveStyleRule('margin', '0');
    expect(getByTestId(testId)).toHaveStyleRule(
      'gap',
      magma.spaceScale.spacing02
    );
    expect(getByTestId(testId)).toHaveStyleRule('flex-direction', 'column');
    expect(getByTestId(testId)).toHaveStyleRule('align-items', 'center');

    rerender(
      <NavTabs iconPosition="left">
        <NavTab testId={testId} icon={icon}>
          Tab
        </NavTab>
      </NavTabs>
    );

    expect(container.querySelector('span')).toHaveStyleRule(
      'margin',
      `0 ${magma.spaceScale.spacing04} 0 0`
    );
    expect(getByTestId(testId)).not.toHaveStyleRule('flex-direction', 'column');
  });

  it('should show icon in left position', () => {
    const testId = 'test-id';

    const icon = <CheckIcon size={18} />;
    const { container, getByTestId } = render(
      <NavTabs iconPosition="left">
        <NavTab testId={testId} icon={icon}>
          Tab
        </NavTab>
      </NavTabs>
    );

    expect(container.querySelector('span')).toHaveStyleRule(
      'margin',
      `0 ${magma.spaceScale.spacing04} 0 0`
    );
    expect(getByTestId(testId)).not.toHaveStyleRule('flex-direction', 'column');
  });

  it('should show icon in bottom position', () => {
    const testId = 'test-id';

    const icon = <CheckIcon size={18} />;
    const { container, getByTestId } = render(
      <NavTabs iconPosition="bottom">
        <NavTab testId={testId} icon={icon}>
          Tab
        </NavTab>
      </NavTabs>
    );
    expect(container.querySelector('span')).toHaveStyleRule('margin', '0');
    expect(getByTestId(testId)).toHaveStyleRule(
      'gap',
      magma.spaceScale.spacing02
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
      <NavTabs iconPosition="right">
        <NavTab testId={testId} icon={icon}>
          Tab
        </NavTab>
      </NavTabs>
    );

    expect(container.querySelector('span')).toHaveStyleRule(
      'margin',
      `0 0 0 ${magma.spaceScale.spacing04}`
    );
    expect(getByTestId(testId)).toHaveStyleRule(
      'flex-direction',
      'row-reverse'
    );
  });

  describe('Test for accessibility', () => {
    it('Does not violate accessibility standards', () => {
      const { container } = render(
        <NavTabs>
          <NavTab>This is tab 1</NavTab>
          <NavTab>This is tab 2</NavTab>
          <NavTab>This is tab 3</NavTab>
        </NavTabs>
      );

      return axe(container.innerHTML, {
        rules: { listitem: { enabled: false } },
      }).then(result => {
        return expect(result).toHaveNoViolations();
      });
    });

    it('Does not violate accessibility standards with custom component tabs', () => {
      const { container } = render(
        <NavTabs aria-label="Custom tabs">
          <NavTab component={<a href="./">Main page</a>} />
          <NavTab isActive component={<a href="./">FAQ</a>} />
          <NavTab component={<a href="./">About us</a>} />
        </NavTabs>
      );

      return axe(container.innerHTML, {
        rules: { listitem: { enabled: false } },
      }).then(result => {
        return expect(result).toHaveNoViolations();
      });
    });
  });
});
