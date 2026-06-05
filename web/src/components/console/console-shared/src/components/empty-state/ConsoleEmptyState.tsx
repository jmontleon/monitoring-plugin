import * as React from 'react';
import {
  EmptyStateActions,
  EmptyStateBody,
  EmptyStateFooter,
  EmptyStateVariant,
  EmptyState,
  EmptyStateProps,
} from '@patternfly/react-core';
import classNames from 'classnames';

export const ConsoleEmptyState: React.FC<ConsoleEmptyStateProps> = ({
  children,
  Icon,
  primaryActions,
  secondaryActions,
  title,
  ...props
}) => {
  const dataTest = props['data-test'] || 'console-empty-state';
  const variant = props.variant || EmptyStateVariant.xs;
  const hasHeader = !!(title || Icon);
  const bodyClassName = classNames({ 'pf-v6-u-m-0': !hasHeader }); // Remove top margin if there's not a header
  const body = children && (
    <EmptyStateBody className={bodyClassName} data-test={`${dataTest}-body`}>
      {children}
    </EmptyStateBody>
  );
  const footer = (primaryActions || secondaryActions) && (
    <EmptyStateFooter data-test={`${dataTest}-footer`}>
      {primaryActions?.length > 0 && (
        <EmptyStateActions data-test={`${dataTest}-primary-actions`}>
          {primaryActions}
        </EmptyStateActions>
      )}
      {secondaryActions?.length > 0 && (
        <EmptyStateActions data-test={`${dataTest}-secondary-actions`}>
          {secondaryActions}
        </EmptyStateActions>
      )}
    </EmptyStateFooter>
  );
  return (
    <EmptyState
      variant={variant}
      data-test={dataTest}
      {...props}
      {...(title ? { titleText: title } : {})}
      {...(Icon ? { icon: <Icon /> } : {})}
    >
      {body}
      {footer}
    </EmptyState>
  );
};
ConsoleEmptyState.displayName = 'ConsoleEmptyState';

type ConsoleEmptyStateProps = Partial<EmptyStateProps> & {
  className?: string;
  'data-test'?: string;
  Icon?: React.ComponentType;
  primaryActions?: React.ReactElement[];
  secondaryActions?: React.ReactElement[];
  title?: string | React.ReactElement;
  variant?: EmptyStateVariant;
};
