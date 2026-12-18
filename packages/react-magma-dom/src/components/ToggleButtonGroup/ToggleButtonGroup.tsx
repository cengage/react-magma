import * as React from 'react';

import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { ThemeInterface } from '../../theme/magma';
import { ThemeContext } from '../../theme/ThemeContext';
import { ButtonColor, ButtonSize } from '../Button';
import { ButtonGroup, ButtonGroupProps } from '../ButtonGroup';
import { ToggleButton, ToggleButtonProps } from '../ToggleButton/ToggleButton';

export enum ToggleButtonGroupRole {
  group = 'group',
  radiogroup = 'radiogroup',
  tablist = 'tablist',
}

export interface ToggleButtonGroupProps extends Omit<ButtonGroupProps, 'role'> {
  /**
   * @children required
   */
  children: React.ReactNode;
  /**
   * Description for aria-describedby
   */
  descriptionId?: string;
  /**
   * Enables a radio configuration throughout the group retaining an active selection at all times.
   * @default false
   */
  enforced?: boolean;
  /**
   * Sets the Toggle Button group to have only one active selection.
   * @default false
   */
  exclusive?: boolean;
  isInverse?: boolean;
  /**
   * The onChange handler for managing state of toggle buttons by your custom logic.
   */
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    value?: string
  ) => void;
  /**
   * ARIA role for the group container. `tablist` renders children as tabs
   * (`aria-selected`); `radiogroup` renders them as radios (`aria-checked`);
   * `group` renders radios or switches based on `exclusive`. `tablist` and
   * `radiogroup` are single-select patterns, so pair them with `exclusive`
   * (and `enforced` for tabs, to keep one selected at all times).
   * @default ToggleButtonGroupRole.group
   */
  role?: ToggleButtonGroupRole;
  /**
   * @internal
   */
  testId?: string;
  /**
   * @internal
   */
  theme?: ThemeInterface;
  /**
   * Value of the toggle button that is the default selected value for the group
   */
  value?: string;
}

export interface ToggleButtonGroupContextInterface {
  ariaChecked?: boolean;
  descriptionId?: string;
  selectedValues?: string[];
  isInverse?: boolean;
  enforced?: boolean;
  exclusive?: boolean;
  role?: ToggleButtonGroupRole;
  selected?: boolean;
  onChange?: (
    event: React.ChangeEvent<HTMLInputElement>,
    value?: string
  ) => void;
  size?: ButtonSize;
}

export const ToggleButtonGroupContext =
  React.createContext<ToggleButtonGroupContextInterface>({});

const StyledButtonGroup = styled(ButtonGroup)<any>`
  gap: ${props => (props.noSpace ? '0' : props.theme.spaceScale.spacing03)};

  &&&& > button {
    margin: 0;
  }

  ${props =>
    props.noSpace &&
    css`
      &&&& > button:not(:first-child) {
        border-left: 1px solid
          ${props.isInverse
            ? props.theme.colors.neutral800
            : props.theme.colors.neutral300};
      }

      &&&& > button:last-child[aria-checked='true'],
      &&&& > button:last-child[aria-selected='true'] {
        border-right-color: transparent;
      }

      &&&& > button:focus {
        box-shadow:
          0 0 0 2px
            ${props.isInverse
              ? props.theme.colors.neutral1100
              : props.theme.colors.neutral0},
          0 0 0 4px
            ${props.isInverse
              ? props.theme.colors.focusInverse
              : props.theme.colors.focus};
        outline: none;
        z-index: 2;
      }

      &&&& > button[aria-checked='true']:focus,
      &&&& > button[aria-selected='true']:focus {
        box-shadow:
          0 0 0 2px
            ${props.isInverse
              ? props.theme.colors.neutral1100
              : props.theme.colors.neutral0},
          0 0 0 4px
            ${props.isInverse
              ? props.theme.colors.focusInverse
              : props.theme.colors.focus};
      }
    `}
`;

export const ToggleButtonGroup = React.forwardRef<
  HTMLDivElement,
  ToggleButtonGroupProps
>((props, ref) => {
  const {
    children,
    enforced,
    exclusive,
    isInverse,
    noSpace,
    onChange,
    onKeyDown,
    role = ToggleButtonGroupRole.group,
    size,
    value,
    testId,
    ...rest
  } = props;
  const theme = React.useContext(ThemeContext);
  const isRadioGroup = role === ToggleButtonGroupRole.radiogroup;

  const defaultSelectedValues = value ? [value] : [];

  // Array of currently selected items
  const [selectedValues, setSelectedValues] = React.useState<string[]>(
    defaultSelectedValues
  );

  React.useEffect(() => {
    if (typeof value === 'string') {
      setSelectedValues([value]);
    }
  }, [value]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value: newSelectedValue } = event.currentTarget;

    const oneBtnSelected = selectedValues.length === 1;
    const newValueAlreadySelected = selectedValues.includes(newSelectedValue);

    if (enforced || (isRadioGroup && exclusive)) {
      if (exclusive) {
        // enforced and exclusive
        if (!newValueAlreadySelected) {
          setSelectedValues([newSelectedValue]);
        }
      } else {
        // enforced, not exclusive
        if (newValueAlreadySelected && !oneBtnSelected) {
          setSelectedValues(selectedValues.filter(i => i !== newSelectedValue));
        } else if (newValueAlreadySelected && oneBtnSelected) {
          setSelectedValues([newSelectedValue]);
        } else {
          setSelectedValues([...selectedValues, newSelectedValue]);
        }
      }
    } else if (exclusive) {
      // exclusive, not enfoced - can have 0 or 1 selected
      if (selectedValues.length === 0) {
        setSelectedValues([newSelectedValue]);
      } else if (newValueAlreadySelected && oneBtnSelected) {
        setSelectedValues(selectedValues.filter(i => i !== newSelectedValue));
      } else if (!newValueAlreadySelected && oneBtnSelected) {
        setSelectedValues([newSelectedValue]);
      }
    } else {
      // not enforced, not exclusive
      if (selectedValues.includes(newSelectedValue)) {
        setSelectedValues(selectedValues.filter(i => i !== newSelectedValue));
      } else {
        setSelectedValues([...selectedValues, newSelectedValue]);
      }
    }

    props.onChange &&
      typeof props.onChange === 'function' &&
      props.onChange(event, newSelectedValue);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);

    if (
      !isRadioGroup ||
      event.defaultPrevented ||
      event.currentTarget.closest('[role="toolbar"]')
    ) {
      return;
    }

    const direction =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? -1
          : 0;
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="radio"]:not(:disabled)'
      )
    );
    const index = buttons.indexOf(event.target as HTMLButtonElement);

    if (!direction || index < 0) {
      return;
    }

    event.preventDefault();

    const next = buttons[(index + direction + buttons.length) % buttons.length];

    next.focus();
    if (next.getAttribute('aria-checked') !== 'true') {
      next.click();
    }
  }

  const enabledButtons = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<ToggleButtonProps> =>
      React.isValidElement<ToggleButtonProps>(child) &&
      child.type === ToggleButton &&
      !child.props.disabled &&
      !child.props.isLoading
  );
  const tabStop =
    enabledButtons.find(child => selectedValues.includes(child.props.value)) ||
    enabledButtons[0];

  const ToggleButtons = React.Children.map(children, (child, index) => {
    const item = child as React.ReactElement<
      React.PropsWithChildren<ToggleButtonProps>
    >;

    if (item.type === ToggleButton && exclusive) {
      return React.cloneElement(item, {
        key: index,
        isChecked: selectedValues.includes(item.props.value?.toString()),
        ...(isRadioGroup && {
          tabIndex:
            item.props.tabIndex ??
            (item.props.value === tabStop?.props.value ? 0 : -1),
        }),
      });
    }

    return child;
  });

  const descriptionId = props.descriptionId;

  return (
    <StyledButtonGroup
      aria-describedby={descriptionId}
      color={ButtonColor.secondary}
      isInverse={isInverse}
      noSpace={noSpace}
      onKeyDown={handleKeyDown}
      ref={ref}
      role={role}
      size={size}
      testId={testId}
      theme={theme}
      {...rest}
    >
      <ToggleButtonGroupContext.Provider
        value={{
          descriptionId,
          selectedValues,
          isInverse,
          enforced,
          exclusive,
          onChange: handleChange,
          role,
          size,
        }}
      >
        {ToggleButtons}
      </ToggleButtonGroupContext.Provider>
    </StyledButtonGroup>
  );
});
