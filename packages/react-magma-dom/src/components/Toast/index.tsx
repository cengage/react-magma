import * as React from 'react';

import styled from '@emotion/styled';

import { getTrapElements, useGenerateId } from '../../utils';
import {
  AlertBase,
  AlertBaseProps,
  AlertVariant,
  transitionDuration,
} from '../AlertBase';
import { ToastsContext } from './ToastsContainer';

/**
 * @children required
 */
export interface ToastProps extends AlertBaseProps {
  /**
   * CSS properties for the alert component within the toast container
   */
  alertStyle?: React.CSSProperties;
  /**
   * CSS properties for the component container
   */
  containerStyle?: React.CSSProperties;
  /**
   * If true, the component will persist until dismissed by the user
   * @default false
   */
  disableAutoDismiss?: boolean;
  /**
   * The variant of the toast, indicating its function in the UI
   * @default AlertVariant.info
   */
  variant?: AlertVariant;
  /**
   * Number of milliseconds the toast displays before it closes
   * @default 5000
   */
  toastDuration?: number;
  /**
   * Action that fires when the close button is clicked (required when dismissible is true)
   */
  onDismiss: () => void;
  /**
   * Action that fires when the mouse enters the component
   */
  onMouseEnter?: (event: React.SyntheticEvent) => void;
  /**
   * Action that fires when the mouse leaves the component
   */
  onMouseLeave?: (event: React.SyntheticEvent) => void;
}

const ToastWrapper = styled.div<{
  bottomOffsetForContainer?: number;
  bottomOffsetForToast?: number;
}>`
  bottom: ${props => props.bottomOffsetForToast + 20}px;
  display: flex;
  left: 20px;
  justify-content: flex-start;
  max-width: 600px;
  min-width: 320px;
  position: fixed;
  transform: translateY(${props => 0 - props.bottomOffsetForContainer}px);
  transition: bottom 0.3s;
  z-index: 999;

  @media (max-width: 600px) {
    bottom: ${props => props.bottomOffsetForToast + 10}px;
    left: 10px;
    right: 10px;
  }
`;

const DEFAULT_TOAST_DURATION = 5000;
const TOAST_HEIGHT = 65;

/** @internal */
interface ToastRegistry {
  current: HTMLDivElement[];
}

/** @internal */
type UpdateToastPosition = () => void;

const toastPositionSubscribers = new WeakMap<
  ToastRegistry,
  Set<UpdateToastPosition>
>();

function subscribeToToastPositions(
  registry: ToastRegistry,
  updatePosition: UpdateToastPosition
) {
  const subscribers =
    toastPositionSubscribers.get(registry) || new Set<UpdateToastPosition>();

  toastPositionSubscribers.set(registry, subscribers);
  subscribers.add(updatePosition);

  return () => {
    subscribers.delete(updatePosition);
    if (subscribers.size === 0) {
      toastPositionSubscribers.delete(registry);
    }
  };
}

function unregisterToast(
  registry: ToastRegistry,
  toastElement: HTMLDivElement | null | undefined
) {
  if (!toastElement || !registry.current.includes(toastElement)) return;

  registry.current = registry.current.filter(toast => toast !== toastElement);

  const subscribers = toastPositionSubscribers.get(registry);

  if (subscribers) {
    Array.from(subscribers).forEach(updatePosition => updatePosition());
  }
}

/** @internal */
interface ToastPositionerProps {
  bottomOffsetForContainer?: number;
  children: React.ReactNode;
  containerElement: React.RefObject<HTMLDivElement>;
  onMouseEnter: React.MouseEventHandler<HTMLDivElement>;
  onMouseLeave: React.MouseEventHandler<HTMLDivElement>;
  style?: React.CSSProperties;
  testId?: string;
  toastsArray: ToastRegistry;
}

function ToastPositioner({
  bottomOffsetForContainer,
  children,
  containerElement,
  onMouseEnter,
  onMouseLeave,
  style,
  testId,
  toastsArray,
}: ToastPositionerProps) {
  const [bottomOffsetForToast, updateBottomOffsetForToast] = React.useState(0);
  const calculateAndSetBottomOffsetForToast = React.useCallback(() => {
    const toastElement = containerElement.current;

    if (!toastsArray || !toastElement) return;

    const index = toastsArray.current.indexOf(toastElement);

    if (index >= 0) {
      updateBottomOffsetForToast(index * TOAST_HEIGHT);
    }
  }, [containerElement, toastsArray]);

  React.useEffect(() => {
    const toastElement = containerElement.current;

    if (!toastsArray || !toastElement) return;

    let active = true;

    const unsubscribe = subscribeToToastPositions(toastsArray, () => {
      if (active && containerElement.current === toastElement) {
        calculateAndSetBottomOffsetForToast();
      }
    });

    if (!toastsArray.current.includes(toastElement)) {
      toastsArray.current = toastsArray.current.concat([toastElement]);
    }
    calculateAndSetBottomOffsetForToast();

    return () => {
      active = false;
      unsubscribe();
      unregisterToast(toastsArray, toastElement);
    };
  }, [calculateAndSetBottomOffsetForToast, containerElement, toastsArray]);

  // Read the current registry after rendering without retaining an old array
  // of peer DOM nodes in effect dependencies. Position updates stay local so
  // they do not rerender Toast's timer logic or its AlertBase child.
  React.useEffect(calculateAndSetBottomOffsetForToast);

  return (
    <ToastWrapper
      bottomOffsetForToast={bottomOffsetForToast}
      bottomOffsetForContainer={bottomOffsetForContainer}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      ref={containerElement}
      style={style}
      data-testid={testId}
    >
      {children}
    </ToastWrapper>
  );
}

export const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (props, ref) => {
    const timerAutoHide = React.useRef<NodeJS.Timeout | null>(null);
    const [isDismissed, setIsDismissed] = React.useState<boolean>(false);
    const [isPaused, setIsPaused] = React.useState<boolean>(false);
    const [timerTimeRemaining, setTimerTimeRemaining] =
      React.useState<number>();
    const mountedRef = React.useRef<boolean>(true);

    const {
      alertStyle,
      id: defaultId,
      testId,
      variant,
      disableAutoDismiss,
      children,
      containerStyle,
      toastDuration,
      ...other
    } = props;

    const id = useGenerateId(defaultId);

    const lastFocus = React.useRef<any>();

    const { bottomOffset, toastsArray } = React.useContext(ToastsContext);

    const timerStartTime = Date.now();

    const containerElement = React.useRef<any>();

    function dismissToast() {
      if (!mountedRef.current) return;

      const toastElement = containerElement.current;

      setIsDismissed(true);

      setTimeout(() => {
        if (toastsArray.current) {
          unregisterToast(toastsArray, toastElement);
        }
      }, 0);
    }

    function clearTimeoutAndDismiss() {
      clearTimeout(timerAutoHide.current);

      dismissToast();

      if (lastFocus.current) {
        lastFocus.current.focus();
      }
    }

    function setAutoHideTimer(duration = DEFAULT_TOAST_DURATION) {
      clearTimeout(timerAutoHide.current);
      const totalDuration = duration + transitionDuration;

      timerAutoHide.current = setTimeout(() => {
        if (mountedRef.current) {
          dismissToast();
        }
      }, totalDuration);
    }

    function handlePause() {
      const duration = timerTimeRemaining
        ? timerTimeRemaining
        : toastDuration
          ? toastDuration
          : DEFAULT_TOAST_DURATION;
      const timeRemaining = duration - (Date.now() - timerStartTime);

      clearTimeout(timerAutoHide.current);
      setTimerTimeRemaining(timeRemaining);

      setIsPaused(true);
    }

    function handleResume() {
      setAutoHideTimer(timerTimeRemaining);
      setIsPaused(false);
    }

    function handleMouseEnter(event: React.SyntheticEvent) {
      props.onMouseEnter &&
        typeof props.onMouseEnter === 'function' &&
        props.onMouseEnter(event);

      if (!props.disableAutoDismiss) {
        handlePause();
      }
    }

    function handleMouseLeave(event: React.SyntheticEvent) {
      props.onMouseLeave &&
        typeof props.onMouseLeave === 'function' &&
        props.onMouseLeave(event);

      if (!props.disableAutoDismiss) {
        handleResume();
      }
    }

    React.useEffect(() => {
      mountedRef.current = true;
      lastFocus.current = document.activeElement as HTMLElement;
      if (!props.disableAutoDismiss) {
        setAutoHideTimer(props.toastDuration);
      }

      return () => {
        clearTimeout(timerAutoHide.current);
        mountedRef.current = false;
      };
    }, [props.disableAutoDismiss, props.toastDuration]);

    React.useEffect(() => {
      if (!props.disableAutoDismiss) {
        const focusableElements = getTrapElements(containerElement);
        focusableElements.forEach(element => {
          element.addEventListener('focus', handlePause);
          element.addEventListener('blur', handleResume);
        });
        return () => {
          focusableElements.forEach(element => {
            element.removeEventListener('focus', handlePause);
            element.removeEventListener('blur', handleResume);
          });
        };
      }
    }, []);

    return (
      <ToastPositioner
        bottomOffsetForContainer={bottomOffset}
        containerElement={containerElement}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={containerStyle}
        testId={testId}
        toastsArray={toastsArray}
      >
        <AlertBase
          {...other}
          forceDismiss={clearTimeoutAndDismiss}
          hasTimerRing={!disableAutoDismiss}
          id={id}
          isDismissible
          isDismissed={isDismissed}
          isPaused={isPaused}
          isToast
          onDismiss={props.onDismiss}
          ref={ref}
          style={{ ...alertStyle }}
          toastDuration={toastDuration ? toastDuration : DEFAULT_TOAST_DURATION}
          variant={variant}
        >
          {children}
        </AlertBase>
      </ToastPositioner>
    );
  }
);
