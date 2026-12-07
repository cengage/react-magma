import React from 'react';

import { toCamelCase } from '../../utils';

/**
 * @deprecated Planned for removal in an upcoming release due to accessibility
 * limitations. Avoid using this component in new code.
 */
export interface TabScrollSpyPanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /*
   * Adds an icon to the navigation Tab.
   */
  icon?: React.ReactElement<any> | React.ReactElement<any>[];

  /*
   * Label for navigation Tab.
   */
  tabLabel: string;
  /**
   * @internal
   */
  testId?: string;
}

/**
 * @deprecated Planned for removal in an upcoming release due to accessibility
 * limitations. Avoid using this component in new code.
 */
export const TabScrollSpyPanel = React.forwardRef<
  HTMLDivElement,
  TabScrollSpyPanelProps
>((props, ref) => {
  const { children, tabLabel, testId, ...other } = props;

  const tabLabelCamelCase = toCamelCase(tabLabel);

  return (
    <section
      {...other}
      id={tabLabelCamelCase}
      data-nav-title={tabLabel}
      data-scrollspy
      data-testid={testId}
      ref={ref}
    >
      {children}
    </section>
  );
});
