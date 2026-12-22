import React from 'react';

import { css } from '@emotion/react';
import styled from '@emotion/styled';
import {
  ChevronLeftOutlinedIcon,
  ChevronRightOutlinedIcon,
  ExpandLessOutlinedIcon,
  ExpandMoreOutlinedIcon,
} from 'react-magma-icons';

import { TabsOrientation } from './shared';
import { I18nContext } from '../../i18n';
import { ThemeInterface } from '../../theme/magma';
import { ThemeContext } from '../../theme/ThemeContext';

export interface ScrollButtonProps
  extends React.HTMLAttributes<HTMLButtonElement> {
  backgroundColor?: string;
  borderPosition?: 'bottom' | 'left' | 'right' | 'top';
  buttonVisible?: boolean;
  isInverse?: boolean;
  orientation?: TabsOrientation;
  theme?: ThemeInterface;
}

const StyledScrollButton = styled.button<ScrollButtonProps>`
  align-items: center;
  border: 0;
  border-bottom: ${props =>
    props.orientation === 'vertical'
      ? 0
      : `1px solid ${
          props.isInverse
            ? props.theme.colors.neutral800
            : props.theme.colors.neutral200
        }`};
  box-sizing: border-box;
  color: ${props =>
    props.isInverse
      ? props.theme.colors.neutral0
      : props.theme.colors.brand.navy};
  cursor: pointer;
  display: ${props => (props.buttonVisible ? 'flex' : 'none')};
  justify-content: center;
  outline-offset: 0;
  position: absolute;
  -webkit-appearance: none;
  z-index: 2;

  bottom: ${props => (props.orientation === 'vertical' ? '0' : '-1px')};
  top: 0;
  width: 40px;

  &:focus {
    outline-offset: -2px;
  }

  &:hover {
    background: ${props =>
      props.isInverse
        ? props.theme.colors.neutral900
        : props.theme.colors.neutral150};
  }

  ${props =>
    props.orientation === 'vertical' &&
    css`
      height: 40px;
      width: calc(100% + 1px);
    `}
`;

const StyledButtonPrev = styled(StyledScrollButton)<ScrollButtonProps>`
  background: ${props =>
    props.isInverse
      ? props.theme.colors.neutral1100
      : props.theme.colors.neutral0};
  border-right: 1px solid
    ${props =>
      props.isInverse
        ? props.theme.colors.neutral800
        : props.theme.colors.neutral200};
  left: 0;

  ${props =>
    props.orientation === 'vertical' &&
    css`
      border-bottom: 1px solid
        ${props.isInverse
          ? props.theme.colors.neutral800
          : props.theme.colors.neutral200};
      border-left: ${props.borderPosition === 'right'
        ? 0
        : `1px solid ${
            props.isInverse
              ? props.theme.colors.neutral800
              : props.theme.colors.neutral200
          }`};
      border-right: ${props.borderPosition === 'right'
        ? `1px solid ${
            props.isInverse
              ? props.theme.colors.neutral800
              : props.theme.colors.neutral200
          }`
        : 0};
      bottom: auto;
      left: ${props.borderPosition === 'right' ? '0' : '-1px'};
      right: ${props.borderPosition === 'right' ? '-1px' : '0'};
    `}
`;

const StyledButtonNext = styled(StyledScrollButton)<ScrollButtonProps>`
  background: ${props =>
    props.isInverse
      ? props.theme.colors.neutral1100
      : props.theme.colors.neutral0};
  border-left: 1px solid
    ${props =>
      props.isInverse
        ? props.theme.colors.neutral800
        : props.theme.colors.neutral200};
  right: 0;

  ${props =>
    props.orientation === 'vertical' &&
    css`
      border-left: ${props.borderPosition === 'right'
        ? 0
        : `1px solid ${
            props.isInverse
              ? props.theme.colors.neutral800
              : props.theme.colors.neutral200
          }`};
      border-right: ${props.borderPosition === 'right'
        ? `1px solid ${
            props.isInverse
              ? props.theme.colors.neutral800
              : props.theme.colors.neutral200
          }`
        : 0};
      border-top: 1px solid
        ${props.isInverse
          ? props.theme.colors.neutral800
          : props.theme.colors.neutral200};
      left: ${props.borderPosition === 'right' ? '0' : '-1px'};
      right: ${props.borderPosition === 'right' ? '-1px' : '0'};
      top: auto;
    `}
`;

export const ButtonPrev = React.forwardRef<
  HTMLButtonElement,
  ScrollButtonProps
>((props, ref) => {
  const theme = React.useContext(ThemeContext);
  const i18n = React.useContext(I18nContext);

  return (
    <StyledButtonPrev
      aria-label={i18n.tabs.previousButtonLabel}
      backgroundColor={props.backgroundColor}
      borderPosition={props.borderPosition}
      buttonVisible={props.buttonVisible}
      data-testid="buttonPrev"
      isInverse={props.isInverse}
      onClick={props.onClick}
      orientation={props.orientation}
      ref={ref}
      theme={props.theme}
    >
      {props.orientation === TabsOrientation.vertical ? (
        <ExpandLessOutlinedIcon size={theme.iconSizes.small} />
      ) : (
        <ChevronLeftOutlinedIcon size={theme.iconSizes.small} />
      )}
    </StyledButtonPrev>
  );
});

export const ButtonNext = React.forwardRef<
  HTMLButtonElement,
  ScrollButtonProps
>((props, ref) => {
  const theme = React.useContext(ThemeContext);
  const i18n = React.useContext(I18nContext);

  return (
    <StyledButtonNext
      aria-label={i18n.tabs.nextButtonLabel}
      backgroundColor={props.backgroundColor}
      borderPosition={props.borderPosition}
      buttonVisible={props.buttonVisible}
      data-testid="buttonNext"
      isInverse={props.isInverse}
      onClick={props.onClick}
      orientation={props.orientation}
      ref={ref}
      theme={props.theme}
    >
      {props.orientation === TabsOrientation.vertical ? (
        <ExpandMoreOutlinedIcon size={theme.iconSizes.small} />
      ) : (
        <ChevronRightOutlinedIcon size={theme.iconSizes.small} />
      )}
    </StyledButtonNext>
  );
});
