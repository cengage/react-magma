import React from 'react';

import { Meta } from '@storybook/react-webpack5';

import { magma } from '../../theme/magma';
import { AlertVariant } from '../AlertBase';
import { Announce } from '../Announce';
import { Button, ButtonSize } from '../Button';
import { Hyperlink } from '../Hyperlink';
import { ToastsContainer, ToastsContext } from './ToastsContainer';

import { Toast } from '.';

export default {
  component: Toast,
  title: 'Toast',
  argTypes: {
    isInverse: {
      control: {
        type: 'boolean',
      },
    },
    disableAutoDismiss: {
      control: {
        type: 'boolean',
      },
    },
    toastDuration: {
      control: {
        type: 'number',
      },
    },
    variant: {
      control: { type: 'select' },
      options: Object.values(AlertVariant),
    },
  },
} as Meta<typeof Toast>;

export const Default = {
  render: args => {
    const [showToast, setShowToast] = React.useState(false);

    function handleClick() {
      setShowToast(true);
    }

    function handleDismiss() {
      setShowToast(false);
    }

    return (
      <div
        style={{
          background: args.isInverse ? magma.colors.neutral1100 : 'none',
        }}
      >
        <Button
          size={ButtonSize.small}
          onClick={handleClick}
          isInverse={args.isInverse}
        >
          Show Default Toast
        </Button>
        <Announce>
          {showToast ? (
            <Toast onDismiss={handleDismiss} {...args}>
              Default Toast
            </Toast>
          ) : null}
        </Announce>
      </div>
    );
  },

  args: {
    variant: AlertVariant.info,
    toastDuration: 5000,
    disableAutoDismiss: false,
    isInverse: false,
  },
};

export const TwoLine = {
  render: args => {
    const [showToast, setShowToast] = React.useState(false);

    function handleClick() {
      setShowToast(true);
    }

    function handleDismiss() {
      setShowToast(false);
    }

    return (
      <div
        style={{
          background: args.isInverse ? magma.colors.neutral1100 : 'none',
        }}
      >
        <Button
          size={ButtonSize.small}
          onClick={handleClick}
          isInverse={args.isInverse}
        >
          Show two line Toast
        </Button>
        <Announce>
          {showToast ? (
            <Toast onDismiss={handleDismiss} {...args}>
              Toast with a breaking line of content which will appear exactly
              right now! Oh, and here is a{' '}
              <Hyperlink to="#">hyperlink</Hyperlink> for fun.
            </Toast>
          ) : null}
        </Announce>
      </div>
    );
  },

  args: {
    ...Default.args,
  },
};

export const Strict = {
  render: args => {
    const [showToast, setShowToast] = React.useState(false);

    function handleClick() {
      setShowToast(true);
    }

    function handleDismiss() {
      setShowToast(false);
    }

    return (
      <React.StrictMode>
        <div
          style={{
            background: args.isInverse ? magma.colors.neutral1100 : 'none',
          }}
        >
          <Button
            size={ButtonSize.small}
            onClick={handleClick}
            isInverse={args.isInverse}
          >
            Show Toast in Strict Mode
          </Button>
          <Announce>
            {showToast ? (
              <Toast onDismiss={handleDismiss} {...args}>
                Default Toast in Strict Mode
              </Toast>
            ) : null}
          </Announce>
        </div>
      </React.StrictMode>
    );
  },

  args: {
    variant: AlertVariant.info,
    toastDuration: 5000,
    disableAutoDismiss: false,
    isInverse: false,
  },
};

// Local state keeps the other branches mounted without rerendering their Toasts.
const LifecycleToast = React.memo(function LifecycleToast({
  name,
}: {
  name: string;
}) {
  const [visible, setVisible] = React.useState(false);

  return (
    <div>
      <Button
        size={ButtonSize.small}
        onClick={() => setVisible(current => !current)}
      >
        {visible ? 'Unmount' : 'Mount'} {name}
      </Button>
      <Announce>
        {visible && (
          <Toast
            disableAutoDismiss
            testId={`lifecycle-toast-${name.toLowerCase()}`}
            onDismiss={() => setVisible(false)}
          >
            Notification {name}
          </Toast>
        )}
      </Announce>
    </div>
  );
});

function LifecycleRegistryInspector() {
  const { toastsArray } = React.useContext(ToastsContext);
  const [result, setResult] = React.useState('Not inspected yet.');

  function inspectRegistry() {
    const nodes: HTMLDivElement[] = toastsArray.current;
    const detached = nodes.filter(node => !node.isConnected).length;

    // Store counts only, so the inspector does not retain removed DOM nodes.
    setResult(`Registered: ${nodes.length}. Detached: ${detached}.`);
  }

  return (
    <div>
      <Button size={ButtonSize.small} onClick={inspectRegistry}>
        Inspect registry
      </Button>
      <p role="status">Last inspection: {result}</p>
    </div>
  );
}

export const UnmountCleanup = {
  parameters: {
    controls: { disable: true },
  },
  render: () => (
    <ToastsContainer>
      <p>Use the Unmount buttons to remove Toasts without dismissing them.</p>
      <ol>
        <li>Mount A, then B. Both notifications should be visible.</li>
        <li>
          Unmount A. B should move to the bottom. Mount C: it should appear
          above B, with no overlap.
        </li>
        <li>
          Unmount B and C, then inspect the registry. Both counts should be
          zero. Repeat: the next notification should start at the bottom.
        </li>
      </ol>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <LifecycleToast name="A" />
        <LifecycleToast name="B" />
        <LifecycleToast name="C" />
      </div>
      <LifecycleRegistryInspector />
    </ToastsContainer>
  ),
};
