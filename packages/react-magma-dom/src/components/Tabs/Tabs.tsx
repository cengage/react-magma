import React from 'react';

import isPropValid from '@emotion/is-prop-valid';
import { css } from '@emotion/react';
import styled from '@emotion/styled';

import { TabsOrientation, TabsTextTransform } from './shared';
import { TabsContainerContext } from './TabsContainer';
import { ButtonNext, ButtonPrev } from './TabsScrollButtons';
import { tabsFitFullWidth, useTabsMeta, useScrollTabFocus } from './utils';
import { useDescendants } from '../../hooks/useDescendants';
import { I18nContext } from '../../i18n';
import { ThemeInterface } from '../../theme/magma';
import { ThemeContext } from '../../theme/ThemeContext';
import { omit, Omit, getNormalizedScrollLeft } from '../../utils';
import { Announce } from '../Announce';
import { VisuallyHidden } from '../VisuallyHidden';

export enum TabsAlignment {
  center = 'center',
  left = 'left',
  right = 'right',
}

export enum TabsBorderPosition {
  bottom = 'bottom',
  left = 'left',
  right = 'right',
  top = 'top',
}

export enum TabsIconPosition {
  bottom = 'bottom',
  left = 'left',
  right = 'right',
  top = 'top',
}

export interface VerticalTabsProps {
  orientation?: TabsOrientation.vertical;
  borderPosition?: TabsBorderPosition.left | TabsBorderPosition.right;
}
export interface HorizontalTabsProps {
  orientation?: TabsOrientation.horizontal;
  borderPosition?: TabsBorderPosition.bottom | TabsBorderPosition.top;
}

export declare type Orientation = HorizontalTabsProps | VerticalTabsProps;

export interface TabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /**
   * Alignment of the tabs menu
   * @default TabsAlignment.left
   */
  alignment?: TabsAlignment;
  /**
   * The text the screen reader will announce that describes your tablist.
   */
  'aria-label'?: string;
  /**
   * Background color for the tabs menu
   */
  backgroundColor?: string;
  /**
   * The orientation of icon on Tab
   * @default TabsIconPosition.left
   */
  iconPosition?: TabsIconPosition;
  /**
   * If false, the divider border is hidden
   * @default true
   */
  hasBorder?: boolean;
  /**
   * If true, displays a divider between each tab in a vertical tab list.
   * This option has no effect on horizontal tabs.
   * @default false
   */
  hasTabDividers?: boolean;
  /**
   * If true, every tab can display a secondary label below its primary label.
   * @default false
   */
  hasSecondaryLabel?: boolean;
  /**
   * If true, the components takes the full width of the screen
   */
  isFullWidth?: boolean;
  isInverse?: boolean;
  /**
   * The onChange handler for managing state of Tabs component by your custom logic.
   */
  onChange?: (newActiveIndex: number) => void;
  /**
   * @default TabsOrientation.horizontal
   */
  orientation?: TabsOrientation;
  /**
   * Determines whether the tab appears in all-caps
   * @default TabsTextTransform.none
   */
  textTransform?: TabsTextTransform;
  /**
   * @internal
   */
  testId?: string;
}

interface TabsContextInterface {
  borderPosition?: TabsBorderPosition;
  buttonRefArray?: React.MutableRefObject<React.MutableRefObject<Element>[]>;
  changeHandler: (
    newActiveIndex: number,
    event?: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => void;
  iconPosition?: TabsIconPosition;
  hasSecondaryLabel?: boolean;
  isInverse?: boolean;
  isFullWidth?: boolean;
  orientation?: TabsOrientation;
  textTransform?: TabsTextTransform;
  registerTabButton: (
    itemRefArray: React.MutableRefObject<React.MutableRefObject<Element>[]>,
    itemRef: React.MutableRefObject<Element>
  ) => void;
}

export const TabsContext = React.createContext<TabsContextInterface>({
  borderPosition: TabsBorderPosition.bottom,
  changeHandler: () => {},
  iconPosition: TabsIconPosition.left,
  hasSecondaryLabel: false,
  isInverse: false,
  isFullWidth: false,
  orientation: TabsOrientation.horizontal,
  textTransform: TabsTextTransform.none,
  registerTabButton: (elements, element) => {},
});

interface StyledContainerProps {
  as?: string;
  borderPosition?: TabsBorderPosition;
  hasBorder?: boolean;
  orientation: TabsOrientation;
  isInverse: boolean;
  backgroundColor: string;
  theme: ThemeInterface;
}

interface TabsBorderLayoutProps {
  borderPosition?: TabsBorderPosition;
  hasBorder?: boolean;
  orientation: TabsOrientation;
}

function hasTabsBorderAt(
  props: TabsBorderLayoutProps,
  side: TabsBorderPosition
) {
  const resolvedBorderPosition =
    props.borderPosition ||
    (props.orientation === TabsOrientation.vertical
      ? TabsBorderPosition.left
      : TabsBorderPosition.bottom);

  return props.hasBorder && resolvedBorderPosition === side;
}

function getTabsBorderTransform(props: TabsBorderLayoutProps) {
  if (hasTabsBorderAt(props, TabsBorderPosition.top)) {
    return 'translateY(-1px)';
  }

  if (hasTabsBorderAt(props, TabsBorderPosition.bottom)) {
    return 'translateY(1px)';
  }

  if (hasTabsBorderAt(props, TabsBorderPosition.left)) {
    return 'translateX(-1px)';
  }

  if (hasTabsBorderAt(props, TabsBorderPosition.right)) {
    return 'translateX(1px)';
  }

  return 'none';
}

function getTabsBorder(props: StyledContainerProps, side: TabsBorderPosition) {
  return hasTabsBorderAt(props, side)
    ? `1px solid ${
        props.isInverse
          ? props.theme.colors.neutral800
          : props.theme.colors.neutral200
      }`
    : 0;
}

export const StyledContainer = styled('div', {
  shouldForwardProp: isPropValid,
})<StyledContainerProps>`
  background-color: ${props =>
    props.backgroundColor ? props.backgroundColor : 'transparent'};
  background: backgroundColor;
  border-bottom: ${props => getTabsBorder(props, TabsBorderPosition.bottom)};
  border-left: ${props => getTabsBorder(props, TabsBorderPosition.left)};
  border-right: ${props => getTabsBorder(props, TabsBorderPosition.right)};
  border-top: ${props => getTabsBorder(props, TabsBorderPosition.top)};
  box-sizing: border-box;
  display: flex;
  height: ${props => (props.orientation === 'vertical' ? '100%' : 'auto')};

  position: relative;
  width: ${props => (props.orientation === 'vertical' ? 'auto' : '100%')};
`;

export const StyledTabsWrapper = styled('div', {
  shouldForwardProp: isPropValid,
})<{
  borderPosition?: TabsBorderPosition;
  hasBorder?: boolean;
  orientation: TabsOrientation;
}>`
  display: flex;
  flex-grow: 1;
  margin-bottom: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.bottom) ? '-1px' : '0'};
  margin-left: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.left) ? '-1px' : '0'};
  margin-right: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.right) ? '-1px' : '0'};
  margin-top: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.top) ? '-1px' : '0'};
  overflow-x: ${props => (props.orientation === 'vertical' ? '' : 'auto')};
  overflow-y: ${props => (props.orientation === 'vertical' ? 'auto' : '')};
  padding-bottom: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.bottom) ? '1px' : '0'};
  padding-left: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.left) ? '1px' : '0'};
  padding-right: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.right) ? '1px' : '0'};
  padding-top: ${props =>
    hasTabsBorderAt(props, TabsBorderPosition.top) ? '1px' : '0'};

  &::-webkit-scrollbar {
    width: 0;
    height: 0;
  }
  scrollbar-width: none;
`;

export const StyledTabs = styled('ul', { shouldForwardProp: isPropValid })<{
  alignment?: TabsAlignment;
  borderPosition?: TabsBorderPosition;
  dividerColor?: string;
  hasBorder?: boolean;
  hasTabDividers?: boolean;
  isInverse?: boolean;
  orientation: TabsOrientation;
}>`
  align-items: center;
  display: flex;
  flex-direction: ${props =>
    props.orientation === 'vertical' ? 'column' : 'row'};
  gap: ${props =>
    props.orientation === TabsOrientation.vertical && props.hasTabDividers
      ? '0'
      : '1px'};
  justify-content: ${props =>
    props.alignment === 'center'
      ? 'center'
      : props.alignment === 'right'
        ? 'flex-end'
        : ''};
  margin: 0;
  padding: 0;
  transform: ${props => getTabsBorderTransform(props)};
  width: 100%;

  ${props =>
    props.orientation === TabsOrientation.vertical &&
    props.hasTabDividers &&
    css`
      > li:not(:last-of-type) {
        border-bottom: 1px solid ${props.dividerColor};
      }
    `}
`;

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps & Orientation>(
  (props, ref) => {
    const {
      alignment,
      backgroundColor,
      borderPosition,
      children,
      hasBorder = true,
      hasSecondaryLabel = false,
      hasTabDividers = false,
      isFullWidth,
      orientation,
      onChange,
      iconPosition,
      testId,
      textTransform,
      ...rest
    } = props;

    const theme = React.useContext(ThemeContext);

    const {
      activeTabIndex,
      setActiveTabIndex,
      isInverseContainer,
      instanceId,
    } = React.useContext(TabsContainerContext);

    const isInverse =
      typeof props.isInverse !== 'undefined'
        ? Boolean(props.isInverse)
        : isInverseContainer;

    const [tabsMeta, tabsHandleMethods, tabsRefs] = useTabsMeta(
      theme,
      orientation,
      backgroundColor,
      isInverse
    );

    const { vertical, background, displayScroll, scrollStart } = tabsMeta;
    const {
      handleStartScrollClick,
      handleEndScrollClick,
      handleTabsScroll,
      scroll,
      updateScrollButtonState,
    } = tabsHandleMethods;
    const { prevButtonRef, nextButtonRef, tabsWrapperRef } = tabsRefs;

    const start = vertical ? 'top' : 'left';
    const end = vertical ? 'bottom' : 'right';

    const [buttonRefArray, registerTabButton] = useDescendants();

    const childrenWrapperRef = React.useRef<HTMLUListElement>();
    const [tabsFitContainer, setTabsFitContainer] = React.useState(true);
    const [scrollAnnouncement, setScrollAnnouncement] = React.useState('');
    const [panelAnnouncement, setPanelAnnouncement] = React.useState('');
    const isInitialMount = React.useRef(true);

    React.useLayoutEffect(() => {
      if (!isFullWidth || vertical) {
        setTabsFitContainer(true);

        return;
      }

      const wrapper = tabsWrapperRef.current;
      const tabList = childrenWrapperRef.current;

      if (!wrapper || !tabList) {
        return;
      }

      let animationFrame: number;
      let isCancelled = false;

      const measureTabs = () => {
        if (isCancelled || wrapper.clientWidth === 0) {
          return;
        }

        const tabs = Array.from(
          tabList.querySelectorAll<HTMLElement>('[role="tab"]')
        );

        if (!tabs.length) {
          return;
        }

        const measurementContainer = document.createElement('div');

        Object.assign(measurementContainer.style, {
          left: '-10000px',
          pointerEvents: 'none',
          position: 'fixed',
          top: '-10000px',
          visibility: 'hidden',
          width: 'max-content',
        });
        measurementContainer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(measurementContainer);

        const tabWidths = tabs.map(tab => {
          const clone = tab.cloneNode(true) as HTMLElement;

          clone.removeAttribute('id');
          clone.querySelectorAll('[id]').forEach(element => {
            element.removeAttribute('id');
          });
          Object.assign(clone.style, {
            flex: 'none',
            fontWeight: isInverse ? '600' : '700',
            maxWidth: 'none',
            minWidth: '0',
            whiteSpace: 'nowrap',
            width: 'max-content',
          });
          measurementContainer.appendChild(clone);

          return clone.getBoundingClientRect().width;
        });

        measurementContainer.remove();

        const tabListStyles = window.getComputedStyle(tabList);
        const gap = Number.parseFloat(
          tabListStyles.columnGap || tabListStyles.gap || '0'
        );
        const nextTabsFitContainer = tabsFitFullWidth(
          wrapper.clientWidth,
          tabWidths,
          Number.isNaN(gap) ? 0 : gap
        );

        setTabsFitContainer(currentValue =>
          currentValue === nextTabsFitContainer
            ? currentValue
            : nextTabsFitContainer
        );
      };

      const scheduleMeasurement = () => {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = window.requestAnimationFrame(measureTabs);
      };

      measureTabs();
      window.addEventListener('resize', scheduleMeasurement);

      let resizeObserver: {
        disconnect: () => void;
        observe: (target: Element) => void;
      };

      const ResizeObserverConstructor = (window as any).ResizeObserver;

      if (ResizeObserverConstructor) {
        resizeObserver = new ResizeObserverConstructor(scheduleMeasurement);
        resizeObserver.observe(wrapper);
      }

      (document as any).fonts?.ready.then(scheduleMeasurement);

      return () => {
        isCancelled = true;
        window.cancelAnimationFrame(animationFrame);
        window.removeEventListener('resize', scheduleMeasurement);
        resizeObserver?.disconnect();
      };
    }, [
      activeTabIndex,
      children,
      hasSecondaryLabel,
      iconPosition,
      isFullWidth,
      isInverse,
      textTransform,
      vertical,
    ]);

    const effectiveIsFullWidth =
      Boolean(isFullWidth) && (vertical || tabsFitContainer);

    React.useLayoutEffect(() => {
      updateScrollButtonState();

      // Switching out of full-width changes the tab list's scroll width after
      // the context update reaches each Tab. Check again on the next frame so
      // the scroll controls appear immediately at the responsive breakpoint.
      const animationFrame = window.requestAnimationFrame(
        updateScrollButtonState
      );

      return () => window.cancelAnimationFrame(animationFrame);
    }, [effectiveIsFullWidth, updateScrollButtonState]);

    function getTabsMeta() {
      const tabsNode = tabsWrapperRef.current;
      let tabsMeta;

      if (tabsNode) {
        const rect = tabsNode.getBoundingClientRect();

        tabsMeta = {
          clientWidth: tabsNode.clientWidth,
          scrollLeft: tabsNode.scrollLeft,
          scrollTop: tabsNode.scrollTop,
          scrollLeftNormalized: getNormalizedScrollLeft(
            tabsNode,
            theme.direction
          ),
          scrollWidth: tabsNode.scrollWidth,
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          right: rect.right,
        };
      }

      let tabMeta;

      if (tabsNode) {
        const childrenArray = childrenWrapperRef.current.children;

        if (childrenArray.length > 0) {
          const tab = childrenArray[activeTabIndex];

          tabMeta = tab ? (tab as any).getBoundingClientRect() : null;
        }
      }

      return { tabsMeta, tabMeta };
    }

    function scrollSelectedIntoView() {
      const { tabsMeta, tabMeta } = getTabsMeta();

      if (!tabMeta || !tabsMeta) {
        return;
      }

      const prevButtonOffset = vertical
        ? Number(prevButtonRef.current.offsetHeight)
        : Number(prevButtonRef.current.offsetWidth);
      const nextButtonOffset = vertical
        ? Number(nextButtonRef.current.offsetHeight)
        : Number(nextButtonRef.current.offsetWidth);

      if (tabMeta[start] < Number(tabsMeta[start]) + prevButtonOffset) {
        // left side of button is out of view
        const nextScrollStart =
          Number(tabsMeta[scrollStart]) +
          (Number(tabMeta[start]) - Number(tabsMeta[start])) -
          prevButtonOffset;

        scroll(nextScrollStart);
      } else if (tabMeta[end] > Number(tabsMeta[end]) - nextButtonOffset) {
        // right side of button is out of view
        const nextScrollStart =
          Number(tabsMeta[scrollStart]) +
          (Number(tabMeta[end]) - Number(tabsMeta[end])) +
          nextButtonOffset;

        scroll(nextScrollStart);
      }
    }

    const scrollInitialActiveIndexIntoView = () => {
      const { tabsMeta, tabMeta } = getTabsMeta();

      if (!tabMeta || !tabsMeta) {
        return;
      }

      const tabCenter = (tabMeta[start] + tabMeta[end]) / 2;
      const containerCenter = (tabsMeta[start] + tabsMeta[end]) / 2;

      const scrollDelta = tabCenter - containerCenter;

      const nextScrollStart = Number(tabsMeta[scrollStart]) + scrollDelta;

      scroll(nextScrollStart);
    };

    React.useEffect(scrollSelectedIntoView, [activeTabIndex]);

    React.useEffect(scrollInitialActiveIndexIntoView, []);

    const { focusFirstVisibleTab } = useScrollTabFocus(
      tabsWrapperRef,
      orientation
    );

    // Announce panel content when active tab changes (excluding initial mount)
    React.useEffect(() => {
      if (isInitialMount.current) {
        isInitialMount.current = false;

        return;
      }

      const panelId = `tabpanel-${instanceId}-${activeTabIndex}`;
      const panelElement = document.getElementById(panelId);

      if (panelElement) {
        const panelText = panelElement.textContent || '';

        setPanelAnnouncement(panelText.trim());
        const timeout = setTimeout(() => setPanelAnnouncement(''), 1000);

        return () => clearTimeout(timeout);
      }
    }, [activeTabIndex, instanceId]);

    function changeHandler(
      newActiveIndex: number,
      event?: React.MouseEvent<HTMLButtonElement, MouseEvent>
    ): void {
      if (
        (event.target as HTMLInputElement).children[0] &&
        (event.target as HTMLInputElement).children[0].hasAttribute('disabled')
      ) {
        event.preventDefault();

        return undefined;
      }

      onChange && typeof onChange === 'function' && onChange(newActiveIndex);

      if (newActiveIndex === activeTabIndex) {
        scrollSelectedIntoView();
      } else {
        setActiveTabIndex(newActiveIndex);
      }
    }

    function tabIsEnabled(tabIndex) {
      return (
        buttonRefArray.current[tabIndex].current.getAttribute('disabled') ===
        null
      );
    }

    function findPreviousEnabledTabIndex(modifiedActiveTabIndex?: number) {
      const currentTabIndex = modifiedActiveTabIndex
        ? modifiedActiveTabIndex
        : activeTabIndex;
      const newActiveTabIndex = currentTabIndex > 0 ? currentTabIndex - 1 : 0;

      if (tabIsEnabled(newActiveTabIndex)) {
        return newActiveTabIndex;
      } else if (newActiveTabIndex - 1 >= 0) {
        return findPreviousEnabledTabIndex(newActiveTabIndex);
      } else {
        return activeTabIndex;
      }
    }

    function findNextEnabledTabIndex(
      lastChildIndex: number,
      modifiedActiveTabIndex?: number
    ) {
      const currentTabIndex =
        modifiedActiveTabIndex === 0 || modifiedActiveTabIndex
          ? modifiedActiveTabIndex
          : activeTabIndex;
      const newActiveTabIndex =
        currentTabIndex < lastChildIndex ? currentTabIndex + 1 : lastChildIndex;

      if (tabIsEnabled(newActiveTabIndex)) {
        return newActiveTabIndex;
      } else if (newActiveTabIndex + 1 <= lastChildIndex) {
        return findNextEnabledTabIndex(lastChildIndex, newActiveTabIndex);
      } else {
        return activeTabIndex;
      }
    }

    function handleKeyDown(event: React.KeyboardEvent) {
      const target = event.target as HTMLButtonElement;

      const role = target.getAttribute('role');

      if (role !== 'tab') {
        return;
      }

      const lastChildIndex = buttonRefArray.current.length - 1;
      let newActiveTabIndex = null;
      const previousItemKey =
        orientation !== TabsOrientation.vertical ? 'ArrowLeft' : 'ArrowUp';
      const nextItemKey =
        orientation !== TabsOrientation.vertical ? 'ArrowRight' : 'ArrowDown';

      switch (event.key) {
        case previousItemKey:
          newActiveTabIndex = findPreviousEnabledTabIndex();
          break;
        case nextItemKey:
          newActiveTabIndex = findNextEnabledTabIndex(lastChildIndex);
          break;
        case 'Home':
          newActiveTabIndex = tabIsEnabled(0)
            ? 0
            : findNextEnabledTabIndex(lastChildIndex, 0);
          break;
        case 'End':
          newActiveTabIndex = tabIsEnabled(lastChildIndex)
            ? lastChildIndex
            : findPreviousEnabledTabIndex(lastChildIndex);
          break;
        default:
          break;
      }

      if (newActiveTabIndex !== null) {
        onChange &&
          typeof onChange === 'function' &&
          onChange(newActiveTabIndex);
        setActiveTabIndex(newActiveTabIndex);
        (
          buttonRefArray.current[newActiveTabIndex].current as HTMLButtonElement
        ).focus();
        event.preventDefault();
      }
    }

    const i18n = React.useContext(I18nContext);
    const ariaLabel = `${rest['aria-label'] || ''}, ${
      orientation === TabsOrientation.vertical
        ? i18n.tabs.verticalTabsInstructions
        : i18n.tabs.horizontalTabsInstructions
    }`;

    const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const handlePrevScrollWithAnnouncement = () => {
      handleStartScrollClick();
      setScrollAnnouncement(i18n.tabs.scrolledBackAnnounce);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setScrollAnnouncement('');
        focusFirstVisibleTab();
      }, 300);
    };

    const handleNextScrollWithAnnouncement = () => {
      handleEndScrollClick();
      setScrollAnnouncement(i18n.tabs.scrolledForwardAnnounce);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setScrollAnnouncement('');
        focusFirstVisibleTab();
      }, 300);
    };

    const other = omit(['aria-label'], rest);

    return (
      <StyledContainer
        data-testid={testId}
        backgroundColor={background}
        borderPosition={borderPosition}
        hasBorder={hasBorder}
        isInverse={isInverse}
        orientation={orientation || TabsOrientation.horizontal}
        ref={ref}
        theme={theme}
        {...other}
      >
        <ButtonPrev
          backgroundColor={background}
          borderPosition={borderPosition}
          buttonVisible={displayScroll.start}
          isInverse={isInverse}
          onClick={handlePrevScrollWithAnnouncement}
          orientation={orientation || TabsOrientation.horizontal}
          ref={prevButtonRef}
          theme={theme}
        />
        <StyledTabsWrapper
          borderPosition={borderPosition}
          data-testid="tabsWrapper"
          hasBorder={hasBorder}
          onScroll={handleTabsScroll}
          orientation={orientation}
          ref={tabsWrapperRef}
        >
          <StyledTabs
            alignment={alignment ? alignment : TabsAlignment.left}
            aria-label={ariaLabel}
            aria-orientation={orientation || TabsOrientation.horizontal}
            borderPosition={borderPosition}
            dividerColor={
              isInverse ? theme.colors.neutral800 : theme.colors.neutral200
            }
            hasBorder={hasBorder}
            hasTabDividers={hasTabDividers}
            isInverse={isInverse}
            onKeyDown={handleKeyDown}
            orientation={orientation}
            ref={childrenWrapperRef}
            role="tablist"
          >
            <TabsContext.Provider
              value={{
                borderPosition,
                buttonRefArray,
                changeHandler,
                hasSecondaryLabel,
                iconPosition,
                isInverse,
                isFullWidth: effectiveIsFullWidth,
                orientation,
                textTransform: textTransform || TabsTextTransform.none,
                registerTabButton,
              }}
            >
              {children}
            </TabsContext.Provider>
          </StyledTabs>
        </StyledTabsWrapper>
        <ButtonNext
          backgroundColor={background}
          borderPosition={borderPosition}
          buttonVisible={displayScroll.end}
          isInverse={isInverse}
          onClick={handleNextScrollWithAnnouncement}
          orientation={orientation || TabsOrientation.horizontal}
          ref={nextButtonRef}
          theme={theme}
        />
        <VisuallyHidden>
          <Announce>{scrollAnnouncement}</Announce>
        </VisuallyHidden>
        <VisuallyHidden>
          <Announce>{panelAnnouncement}</Announce>
        </VisuallyHidden>
      </StyledContainer>
    );
  }
);
