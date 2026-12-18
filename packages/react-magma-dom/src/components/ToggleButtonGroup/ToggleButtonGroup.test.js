import React from 'react';

import { render, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { transparentize } from 'polished';

import { axe } from '../../../axe-helper';
import { magma } from '../../theme/magma';
import { ToggleButton } from '../ToggleButton';

import { ToggleButtonGroup } from '.';

const TEXT = 'Test Text';
const testId = 'test-id';

describe('ToggleButtonGroup', () => {
  it('Should find element by testId', () => {
    const { getByTestId } = render(<ToggleButtonGroup testId={testId} />);

    expect(getByTestId(testId)).toBeInTheDocument();
  });

  it('Toggle Button Groups are compliant with accessibility', () => {
    const { container } = render(<ToggleButtonGroup />);
    return axe(container.innerHTML).then(result => {
      return expect(result).toHaveNoViolations();
    });
  });

  it('Has a container for multiple buttons', () => {
    const { getByTestId } = render(
      <ToggleButtonGroup testId={testId}>
        <ToggleButton value="1">{TEXT}</ToggleButton>
        <ToggleButton value="2" testId={`${testId}-1`}>
          {TEXT}
        </ToggleButton>
        <ToggleButton value="3">{TEXT}</ToggleButton>
      </ToggleButtonGroup>
    );
    const wrapper = getByTestId(testId);

    expect(wrapper).toHaveStyleRule('gap', magma.spaceScale.spacing03);
    expect(getByTestId(`${testId}-1`)).toHaveStyleRule(
      'padding',
      `${magma.spaceScale.spacing04} ${magma.spaceScale.spacing05}`
    );
  });

  it('Has no space and consistent separators when noSpace is true', () => {
    const { getByTestId, rerender } = render(
      <ToggleButtonGroup noSpace testId={testId}>
        <ToggleButton value="1">{TEXT}</ToggleButton>
        <ToggleButton value="2">{TEXT}</ToggleButton>
      </ToggleButtonGroup>
    );

    const wrapper = getByTestId(testId);

    expect(wrapper).toHaveStyleRule('gap', '0');
    expect(wrapper).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral300}`,
      { target: '>button:not(:first-child)' }
    );
    expect(wrapper).toHaveStyleRule(
      'box-shadow',
      `0 0 0 2px ${magma.colors.neutral0},0 0 0 4px ${magma.colors.focus}`,
      { target: '>button:focus' }
    );
    expect(wrapper).toHaveStyleRule(
      'box-shadow',
      `0 0 0 2px ${magma.colors.neutral0},0 0 0 4px ${magma.colors.focus}`,
      { target: ">button[aria-checked='true']:focus" }
    );
    expect(wrapper).toHaveStyleRule('outline', 'none', {
      target: '>button:focus',
    });

    rerender(
      <ToggleButtonGroup noSpace isInverse testId={testId}>
        <ToggleButton value="1">{TEXT}</ToggleButton>
        <ToggleButton value="2">{TEXT}</ToggleButton>
      </ToggleButtonGroup>
    );

    expect(wrapper).toHaveStyleRule(
      'border-left',
      `1px solid ${magma.colors.neutral800}`,
      { target: '>button:not(:first-child)' }
    );
    expect(wrapper).toHaveStyleRule(
      'box-shadow',
      `0 0 0 2px ${magma.colors.neutral1100},0 0 0 4px ${magma.colors.focusInverse}`,
      { target: '>button:focus' }
    );
    expect(wrapper).toHaveStyleRule(
      'box-shadow',
      `0 0 0 2px ${magma.colors.neutral1100},0 0 0 4px ${magma.colors.focusInverse}`,
      { target: ">button[aria-checked='true']:focus" }
    );
  });

  it('Removes the outer right border when the last button is selected', () => {
    const { getByTestId } = render(
      <ToggleButtonGroup noSpace value="2" testId={testId}>
        <ToggleButton value="1">{TEXT}</ToggleButton>
        <ToggleButton value="2">{TEXT}</ToggleButton>
      </ToggleButtonGroup>
    );

    expect(getByTestId(testId)).toHaveStyleRule(
      'border-right-color',
      'transparent',
      { target: ">button:last-child[aria-checked='true']" }
    );
  });

  describe('States', () => {
    describe('Enforced', () => {
      it('Should require one button remain selected', () => {
        const { getByTestId } = render(
          <ToggleButtonGroup enforced>
            <ToggleButton value="1" testId={testId}>
              Button One
            </ToggleButton>
            <ToggleButton value="2" testId={`${testId}-1`}>
              Button Two
            </ToggleButton>
          </ToggleButtonGroup>
        );

        const buttonOne = getByTestId(testId);
        // ensure that clicking either the button or child SVG works
        const buttonOneSvg = buttonOne.children[0];
        expect(buttonOne).toHaveAttribute('aria-checked', 'false');
        fireEvent.click(buttonOneSvg);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
        fireEvent.click(buttonOne);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
      });
    });

    describe('Exclusive', () => {
      it('Should allow just one selected button at a time', () => {
        const { getByTestId } = render(
          <ToggleButtonGroup exclusive>
            <ToggleButton value="1" testId={testId}>
              Button One
            </ToggleButton>
            <ToggleButton value="2" testId={`${testId}-1`}>
              Button Two
            </ToggleButton>
          </ToggleButtonGroup>
        );

        const buttonOne = getByTestId(testId);
        // ensure that clicking either the button or child SVG works
        const buttonOneSvg = buttonOne.children[0];
        const buttonTwo = getByTestId(`${testId}-1`);

        expect(buttonOne).toHaveAttribute('aria-checked', 'false');
        fireEvent.click(buttonOneSvg);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
        fireEvent.click(buttonTwo);
        expect(buttonOne).toHaveAttribute('aria-checked', 'false');
      });
    });

    describe('Enforced and Exclusive', () => {
      it('Should require one button remain selected', () => {
        const { getByTestId } = render(
          <ToggleButtonGroup exclusive enforced>
            <ToggleButton value="1" testId={testId}>
              Button One
            </ToggleButton>
            <ToggleButton value="2" testId={`${testId}-1`}>
              Button Two
            </ToggleButton>
          </ToggleButtonGroup>
        );

        const buttonOne = getByTestId(testId);
        // ensure that clicking either the button or child SVG works
        const buttonOneSvg = buttonOne.children[0];
        const buttonTwo = getByTestId(`${testId}-1`);

        expect(buttonOne).toHaveAttribute('aria-checked', 'false');
        fireEvent.click(buttonOneSvg);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
        fireEvent.click(buttonOneSvg);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
        fireEvent.click(buttonTwo);
        expect(buttonOne).toHaveAttribute('aria-checked', 'false');
        expect(buttonTwo).toHaveAttribute('aria-checked', 'true');
      });
    });

    describe('Neither enforced or exclusive', () => {
      it('Should allow multiple selected buttons at a time', () => {
        const { getByTestId } = render(
          <ToggleButtonGroup>
            <ToggleButton value="1" testId={testId}>
              {TEXT}
            </ToggleButton>
            <ToggleButton value="2" testId={`${testId}-1`}>
              {TEXT}
            </ToggleButton>
          </ToggleButtonGroup>
        );

        const buttonOne = getByTestId(testId);
        const buttonTwo = getByTestId(`${testId}-1`);

        fireEvent.click(buttonOne);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
        fireEvent.click(buttonTwo);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
        expect(buttonTwo).toHaveAttribute('aria-checked', 'true');
      });
    });

    describe('Default value', () => {
      it('Should allow a default selection set by the user', () => {
        const { getByTestId } = render(
          <ToggleButtonGroup value="one">
            <ToggleButton value="one" testId={testId}>
              {TEXT}
            </ToggleButton>
            <ToggleButton value="two" testId={`${testId}-1`}>
              {TEXT}
            </ToggleButton>
          </ToggleButtonGroup>
        );

        const buttonOne = getByTestId(testId);
        expect(buttonOne).toHaveStyleRule(
          'background',
          magma.colors.neutral700
        );
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
      });

      it('Should allow a default selection set by the user to be unselected', () => {
        const { getByTestId } = render(
          <ToggleButtonGroup value="one">
            <ToggleButton value="one" testId={testId}>
              {TEXT}
            </ToggleButton>
            <ToggleButton value="two" testId={`${testId}-1`}>
              {TEXT}
            </ToggleButton>
          </ToggleButtonGroup>
        );

        const buttonOne = getByTestId(testId);
        expect(buttonOne).toHaveAttribute('aria-checked', 'true');
        fireEvent.click(buttonOne);
        expect(buttonOne).toHaveAttribute('aria-checked', 'false');
      });
    });
  });

  it('Should fire the onChange function when any button in the group is clicked', () => {
    const onChangeMock = jest.fn();
    const { getByTestId } = render(
      <ToggleButtonGroup onChange={onChangeMock} value="one">
        <ToggleButton testId={testId} value="one">
          {TEXT}
        </ToggleButton>
        <ToggleButton value="two">{TEXT}</ToggleButton>
      </ToggleButtonGroup>
    );

    const buttonOne = getByTestId(testId);

    expect(buttonOne).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(buttonOne);
    expect(onChangeMock).toHaveBeenCalledTimes(1);
  });

  describe('Role configuration', () => {
    it('Moves focus and selection with arrow keys, wrapping and skipping disabled radios', async () => {
      const onChange = jest.fn();
      const onKeyDown = jest.fn();
      const { getAllByRole } = render(
        <ToggleButtonGroup
          role="radiogroup"
          exclusive
          value="two"
          onChange={onChange}
          onKeyDown={onKeyDown}
          aria-label="Options"
        >
          <ToggleButton value="one">One</ToggleButton>
          <ToggleButton value="disabled" disabled>
            Disabled
          </ToggleButton>
          <ToggleButton value="two">Two</ToggleButton>
          <ToggleButton value="three">Three</ToggleButton>
        </ToggleButtonGroup>
      );
      const [one, disabled, two, three] = getAllByRole('radio');

      two.focus();

      for (const [key, radio] of [
        ['{ArrowRight}', three],
        ['{ArrowDown}', one],
        ['{ArrowLeft}', three],
        ['{ArrowUp}', two],
        ['{ArrowUp}', one],
        ['{ArrowRight}', two],
      ]) {
        await userEvent.keyboard(key);

        expect(radio).toHaveFocus();
        expect(radio).toHaveAttribute('aria-checked', 'true');
        expect(
          getAllByRole('radio').filter(
            button => button.getAttribute('aria-checked') === 'true'
          )
        ).toHaveLength(1);
        expect(onChange).toHaveBeenLastCalledWith(
          expect.anything(),
          radio.value
        );
      }

      onKeyDown.mockImplementationOnce(event => event.preventDefault());
      await userEvent.keyboard('{ArrowRight}');
      expect(two).toHaveFocus();
      expect(two).toHaveAttribute('aria-checked', 'true');
      expect(disabled).toHaveAttribute('aria-checked', 'false');
      expect(onChange).toHaveBeenCalledTimes(6);
    });

    it('Uses one Tab stop and selects with Space without clearing the selected radio', async () => {
      const { container, getAllByRole, getByText } = render(
        <>
          <button>Before</button>
          <ToggleButtonGroup role="radiogroup" exclusive aria-label="Options">
            <ToggleButton value="disabled" disabled>
              Disabled
            </ToggleButton>
            <ToggleButton value="one">One</ToggleButton>
            <ToggleButton value="two">Two</ToggleButton>
          </ToggleButtonGroup>
          <button>After</button>
        </>
      );
      const [, one, two] = getAllByRole('radio');

      await userEvent.tab();
      await userEvent.tab();
      expect(one).toHaveFocus();
      expect(one).toHaveAttribute('aria-checked', 'false');

      await userEvent.keyboard(' ');
      expect(one).toHaveAttribute('aria-checked', 'true');
      await userEvent.keyboard(' ');
      expect(one).toHaveAttribute('aria-checked', 'true');

      await userEvent.tab();
      expect(getByText('After')).toHaveFocus();
      await userEvent.tab({ shift: true });
      expect(one).toHaveFocus();

      await userEvent.click(two);
      await userEvent.tab({ shift: true });
      expect(getByText('Before')).toHaveFocus();
      await userEvent.tab();
      expect(two).toHaveFocus();
      expect(await axe(container)).toHaveNoViolations();
    });

    it('Defaults the container to role="group"', () => {
      const { getByTestId } = render(
        <ToggleButtonGroup testId={testId}>
          <ToggleButton value="one">{TEXT}</ToggleButton>
        </ToggleButtonGroup>
      );

      expect(getByTestId(testId)).toHaveAttribute('role', 'group');
    });

    it('Honors a custom role on the container ("radiogroup")', () => {
      const { getByTestId } = render(
        <ToggleButtonGroup testId={testId} exclusive role="radiogroup">
          <ToggleButton value="one" testId={`${testId}-btn`}>
            {TEXT}
          </ToggleButton>
        </ToggleButtonGroup>
      );

      expect(getByTestId(testId)).toHaveAttribute('role', 'radiogroup');
      // Children keep their existing semantics in radiogroup mode.
      expect(getByTestId(`${testId}-btn`)).toHaveAttribute('role', 'radio');
      expect(getByTestId(`${testId}-btn`)).toHaveAttribute(
        'aria-checked',
        'false'
      );
    });

    it('Renders a tablist container with tab-roled children using aria-selected', () => {
      const { getByTestId } = render(
        <ToggleButtonGroup
          testId={testId}
          exclusive
          enforced
          role="tablist"
          value="one"
        >
          <ToggleButton value="one" testId={`${testId}-btn-1`}>
            Teacher View
          </ToggleButton>
          <ToggleButton value="two" testId={`${testId}-btn-2`}>
            Student View
          </ToggleButton>
        </ToggleButtonGroup>
      );

      expect(getByTestId(testId)).toHaveAttribute('role', 'tablist');

      const buttonOne = getByTestId(`${testId}-btn-1`);
      const buttonTwo = getByTestId(`${testId}-btn-2`);

      expect(buttonOne).toHaveAttribute('role', 'tab');
      expect(buttonTwo).toHaveAttribute('role', 'tab');

      expect(buttonOne).toHaveAttribute('aria-selected', 'true');
      expect(buttonTwo).toHaveAttribute('aria-selected', 'false');
      expect(buttonOne).not.toHaveAttribute('aria-checked');

      fireEvent.click(buttonTwo);
      expect(buttonOne).toHaveAttribute('aria-selected', 'false');
      expect(buttonTwo).toHaveAttribute('aria-selected', 'true');
    });

    it('Renders radios for a radiogroup role', () => {
      const { getByTestId } = render(
        <ToggleButtonGroup testId={testId} exclusive role="radiogroup">
          <ToggleButton value="one" testId={`${testId}-1`}>
            {TEXT}
          </ToggleButton>
          <ToggleButton value="two" testId={`${testId}-2`}>
            {TEXT}
          </ToggleButton>
        </ToggleButtonGroup>
      );

      const buttonOne = getByTestId(`${testId}-1`);
      const buttonTwo = getByTestId(`${testId}-2`);

      // radiogroup always renders radios, never switches.
      expect(buttonOne).toHaveAttribute('role', 'radio');
      expect(buttonTwo).toHaveAttribute('role', 'radio');
      expect(buttonOne).toHaveAttribute('aria-checked', 'false');
    });

    it('Renders tabs with aria-selected for a tablist role', () => {
      const { getByTestId } = render(
        <ToggleButtonGroup testId={testId} exclusive enforced role="tablist">
          <ToggleButton value="one" testId={`${testId}-1`}>
            {TEXT}
          </ToggleButton>
          <ToggleButton value="two" testId={`${testId}-2`}>
            {TEXT}
          </ToggleButton>
        </ToggleButtonGroup>
      );

      const buttonOne = getByTestId(`${testId}-1`);
      const buttonTwo = getByTestId(`${testId}-2`);

      expect(buttonOne).toHaveAttribute('role', 'tab');
      expect(buttonTwo).toHaveAttribute('role', 'tab');
      expect(buttonOne).toHaveAttribute('aria-selected', 'false');
      expect(buttonOne).not.toHaveAttribute('aria-checked');
    });
  });
});
