import React from 'react';

import {
  act,
  cleanup,
  fireEvent,
  render,
  within,
} from '@testing-library/react';

import { ToastsContainer, ToastsContext } from './ToastsContainer';

import { Toast } from '.';

function RegistryProbe({ registryRef }) {
  const { toastsArray } = React.useContext(ToastsContext);

  React.useEffect(() => {
    registryRef.current = toastsArray;
  }, [registryRef, toastsArray]);

  return null;
}

function providerTree(ids, registryRef, onDismiss) {
  return (
    <ToastsContainer>
      <RegistryProbe registryRef={registryRef} />
      {ids.map(id => (
        <Toast
          key={id}
          id={id}
          testId={id}
          disableAutoDismiss
          onDismiss={onDismiss}
        >
          Notification {id}
        </Toast>
      ))}
    </ToastsContainer>
  );
}

describe('Toast registration lifecycle', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.clearAllTimers();
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  it('should release the registered node when the whole provider unmounts without dismissing', () => {
    const registryRef = React.createRef();
    const onDismiss = jest.fn();
    const { getByTestId, unmount } = render(
      <ToastsContainer>
        <RegistryProbe registryRef={registryRef} />
        <Toast testId="registered-toast" onDismiss={onDismiss}>
          Notification
        </Toast>
      </ToastsContainer>
    );
    const registry = registryRef.current;
    const node = getByTestId('registered-toast');

    expect(registry.current).toEqual([node]);

    unmount();

    expect(node.isConnected).toBe(false);
    expect(registry.current).toHaveLength(0);

    act(() => {
      jest.runOnlyPendingTimers();
    });

    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('should preserve remaining registrations and the next toast position while the provider stays mounted', () => {
    const registryRef = React.createRef();
    const onDismiss = jest.fn();
    const { getByTestId, rerender, unmount } = render(
      providerTree(['first', 'removed', 'third'], registryRef, onDismiss)
    );
    const registry = registryRef.current;
    const first = getByTestId('first');
    const removed = getByTestId('removed');
    const third = getByTestId('third');

    expect(registry.current).toEqual([first, removed, third]);

    rerender(providerTree(['first', 'third'], registryRef, onDismiss));

    expect(registryRef.current).toBe(registry);
    expect(removed.isConnected).toBe(false);
    expect(registry.current).toHaveLength(2);
    expect(registry.current).toEqual([first, third]);

    rerender(providerTree(['first', 'third', 'next'], registryRef, onDismiss));

    expect(getByTestId('first')).toBe(first);
    expect(getByTestId('third')).toBe(third);
    expect(registry.current).toEqual([first, third, getByTestId('next')]);
    expect(getByTestId('next')).toHaveStyleRule('bottom', '150px');

    unmount();

    expect(registry.current).toHaveLength(0);
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it.each([1, 100])(
    'should release %i standalone registrations through repeated mount and unmount cycles',
    count => {
      const registryRef = React.createRef();
      const onDismiss = jest.fn();

      render(<RegistryProbe registryRef={registryRef} />);

      const registry = registryRef.current;
      const baseline = [...registry.current];

      for (let cycle = 0; cycle < 3; cycle++) {
        const ids = Array.from(
          { length: count },
          (_, index) => `standalone-${cycle}-${index}`
        );
        const { getByTestId, unmount } = render(
          <>
            {ids.map(id => (
              <Toast
                key={id}
                id={id}
                testId={id}
                disableAutoDismiss
                onDismiss={onDismiss}
              >
                Notification {id}
              </Toast>
            ))}
          </>
        );
        const nodes = ids.map(id => getByTestId(id));

        expect(registry.current).toEqual([...baseline, ...nodes]);

        unmount();

        expect(nodes.every(node => !node.isConnected)).toBe(true);
        expect(registry.current).toHaveLength(baseline.length);
        expect(registry.current).toEqual(baseline);
      }

      expect(onDismiss).not.toHaveBeenCalled();
    }
  );

  it('should preserve a standalone toast registered by a different mounted root', () => {
    const registryRef = React.createRef();
    const onDismiss = jest.fn();

    render(<RegistryProbe registryRef={registryRef} />);

    const registry = registryRef.current;
    const baseline = [...registry.current];
    const firstRoot = render(
      <Toast testId="first-root" disableAutoDismiss onDismiss={onDismiss}>
        First root
      </Toast>
    );
    const secondRoot = render(
      <Toast testId="second-root" disableAutoDismiss onDismiss={onDismiss}>
        Second root
      </Toast>
    );
    const first = firstRoot.getByTestId('first-root');
    const second = secondRoot.getByTestId('second-root');

    expect(registry.current).toEqual([...baseline, first, second]);

    firstRoot.unmount();

    expect(first.isConnected).toBe(false);
    expect(second.isConnected).toBe(true);
    expect(registry.current).toHaveLength(baseline.length + 1);
    expect(registry.current).toEqual([...baseline, second]);

    secondRoot.unmount();

    expect(registry.current).toHaveLength(baseline.length);
    expect(registry.current).toEqual(baseline);
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('should keep separate toast roots from overlapping after another root unmounts', () => {
    const registryRef = React.createRef();
    const onDismiss = jest.fn();

    render(<RegistryProbe registryRef={registryRef} />);

    const firstRoot = render(
      <Toast testId="isolated-first" disableAutoDismiss onDismiss={onDismiss}>
        First notification
      </Toast>
    );
    const survivorRoot = render(
      <Toast
        testId="isolated-survivor"
        disableAutoDismiss
        onDismiss={onDismiss}
      >
        Surviving notification
      </Toast>
    );
    const survivor = survivorRoot.getByTestId('isolated-survivor');

    expect(survivor).toHaveStyleRule('bottom', '85px');

    firstRoot.unmount();

    expect(survivorRoot.getByTestId('isolated-survivor')).toBe(survivor);
    expect(survivor).toHaveStyleRule('bottom', '20px');

    const addedRoot = render(
      <Toast testId="isolated-added" disableAutoDismiss onDismiss={onDismiss}>
        Added notification
      </Toast>
    );
    const added = addedRoot.getByTestId('isolated-added');

    expect(survivor).toHaveStyleRule('bottom', '20px');
    expect(added).toHaveStyleRule('bottom', '85px');
    expect(registryRef.current.current).toEqual([survivor, added]);

    survivorRoot.unmount();

    expect(added).toHaveStyleRule('bottom', '20px');

    addedRoot.unmount();

    expect(registryRef.current.current).toHaveLength(0);
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('should update positions across independent memoized branches of a live provider', () => {
    const registryRef = React.createRef();
    const onDismiss = jest.fn();
    const controls = {};
    const Branch = React.memo(function Branch({ id, initial }) {
      const [visible, setVisible] = React.useState(initial);

      controls[id] = setVisible;

      return visible ? (
        <Toast id={id} testId={id} disableAutoDismiss onDismiss={onDismiss}>
          Notification {id}
        </Toast>
      ) : null;
    });
    const { getByTestId, unmount } = render(
      <ToastsContainer>
        <RegistryProbe registryRef={registryRef} />
        <Branch id="branch-first" initial />
        <Branch id="branch-survivor" initial />
        <Branch id="branch-added" initial={false} />
      </ToastsContainer>
    );
    const survivor = getByTestId('branch-survivor');

    expect(survivor).toHaveStyleRule('bottom', '85px');

    act(() => controls['branch-first'](false));

    expect(getByTestId('branch-survivor')).toBe(survivor);
    expect(survivor).toHaveStyleRule('bottom', '20px');

    act(() => controls['branch-added'](true));

    expect(survivor).toHaveStyleRule('bottom', '20px');
    expect(getByTestId('branch-added')).toHaveStyleRule('bottom', '85px');
    expect(registryRef.current.current).toEqual([
      survivor,
      getByTestId('branch-added'),
    ]);

    fireEvent.click(within(survivor).getByRole('button'));

    act(() => {
      jest.advanceTimersByTime(0);
    });

    expect(survivor).toBeInTheDocument();
    expect(getByTestId('branch-added')).toHaveStyleRule('bottom', '20px');
    expect(registryRef.current.current).toEqual([getByTestId('branch-added')]);

    act(() => {
      jest.advanceTimersByTime(200);
    });

    unmount();

    expect(registryRef.current.current).toHaveLength(0);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('should preserve the surviving toast timer and DOM when its position changes', () => {
    const onDismiss = jest.fn();
    const controls = {};
    const alertRef = React.createRef();
    let now = 0;
    const dateNow = jest.spyOn(Date, 'now').mockImplementation(() => now);
    const advance = duration => {
      now += duration;
      act(() => {
        jest.advanceTimersByTime(duration);
      });
    };
    const FirstBranch = React.memo(function FirstBranch() {
      const [visible, setVisible] = React.useState(true);

      controls.hideFirst = () => setVisible(false);

      return visible ? (
        <Toast disableAutoDismiss onDismiss={onDismiss}>
          First notification
        </Toast>
      ) : null;
    });
    const SurvivorBranch = React.memo(function SurvivorBranch() {
      return (
        <Toast
          testId="timed-survivor"
          toastDuration={10000}
          onDismiss={onDismiss}
          ref={alertRef}
        >
          Timed notification
        </Toast>
      );
    });

    try {
      const { getByTestId, unmount } = render(
        <ToastsContainer>
          <FirstBranch />
          <SurvivorBranch />
        </ToastsContainer>
      );
      const survivor = getByTestId('timed-survivor');
      const alert = alertRef.current;

      expect(survivor).toHaveStyleRule('bottom', '85px');

      advance(2000);
      act(() => controls.hideFirst());

      expect(getByTestId('timed-survivor')).toBe(survivor);
      expect(alertRef.current).toBe(alert);

      // Separate order cases prove reindexing. This regression guard also
      // passes the old behavior without notifications and protects its clock.

      advance(1000);
      fireEvent.mouseOver(survivor);
      advance(1000);
      fireEvent.mouseLeave(survivor);

      // Seven seconds remain after hovering at t=3s. Preserve Toast's existing
      // 500ms timer transition and AlertBase's separate 200ms exit callback.
      advance(7499);

      expect(onDismiss).not.toHaveBeenCalled();

      advance(1);

      expect(onDismiss).not.toHaveBeenCalled();

      advance(199);

      expect(onDismiss).not.toHaveBeenCalled();

      advance(1);

      expect(onDismiss).toHaveBeenCalledTimes(1);

      unmount();
    } finally {
      dateNow.mockRestore();
    }
  });

  it.each([false, true])(
    'should preserve another toast when a dismissed toast unmounts (deferred removal flushed: %s)',
    flushDeferredRemoval => {
      const registryRef = React.createRef();
      const onDismiss = jest.fn();
      const onRemainingDismiss = jest.fn();
      const tree = showDismissed => (
        <ToastsContainer>
          <RegistryProbe registryRef={registryRef} />
          {showDismissed && (
            <Toast
              key="dismissed"
              testId="dismissed"
              disableAutoDismiss
              onDismiss={onDismiss}
            >
              Dismissed notification
            </Toast>
          )}
          <Toast
            key="remaining"
            testId="remaining"
            disableAutoDismiss
            onDismiss={onRemainingDismiss}
          >
            Remaining notification
          </Toast>
        </ToastsContainer>
      );
      const { getByTestId, rerender, unmount } = render(tree(true));
      const registry = registryRef.current;
      const dismissed = getByTestId('dismissed');
      const remaining = getByTestId('remaining');

      fireEvent.click(within(dismissed).getByRole('button'));

      if (flushDeferredRemoval) {
        act(() => {
          jest.advanceTimersByTime(0);
        });
      }

      rerender(tree(false));

      expect(dismissed.isConnected).toBe(false);
      expect(registry.current).toHaveLength(1);
      expect(registry.current).toEqual([remaining]);

      act(() => {
        jest.advanceTimersByTime(0);
      });

      expect(getByTestId('remaining')).toBe(remaining);
      expect(registry.current).toEqual([remaining]);
      expect(onRemainingDismiss).not.toHaveBeenCalled();

      // AlertBase's existing 200ms callback updates unmounted state on React 17;
      // this guard only exercises Toast's 0ms registry cleanup.
      jest.clearAllTimers();

      unmount();

      expect(registry.current).toHaveLength(0);
    }
  );

  it('should transfer a mounted toast when its registry changes without removing other registrations', () => {
    const previousRegistry = { current: [] };
    const nextRegistry = { current: [] };
    const onDismiss = jest.fn();
    const tree = registry => (
      <>
        <ToastsContext.Provider
          value={{ bottomOffset: 0, toastsArray: previousRegistry }}
        >
          <Toast
            testId="previous-owner"
            disableAutoDismiss
            onDismiss={onDismiss}
          >
            Previous registry notification
          </Toast>
        </ToastsContext.Provider>
        <ToastsContext.Provider
          value={{ bottomOffset: 0, toastsArray: nextRegistry }}
        >
          <Toast testId="next-owner" disableAutoDismiss onDismiss={onDismiss}>
            Next registry notification
          </Toast>
        </ToastsContext.Provider>
        <ToastsContext.Provider
          value={{ bottomOffset: 0, toastsArray: registry }}
        >
          <Toast testId="transferred" disableAutoDismiss onDismiss={onDismiss}>
            Transferred notification
          </Toast>
        </ToastsContext.Provider>
      </>
    );
    const { getByTestId, rerender, unmount } = render(tree(previousRegistry));
    const previousOwner = getByTestId('previous-owner');
    const nextOwner = getByTestId('next-owner');
    const transferred = getByTestId('transferred');

    expect(previousRegistry.current).toEqual([previousOwner, transferred]);
    expect(nextRegistry.current).toEqual([nextOwner]);

    rerender(tree(nextRegistry));

    expect(getByTestId('transferred')).toBe(transferred);
    expect(previousRegistry.current).toEqual([previousOwner]);
    expect(nextRegistry.current).toEqual([nextOwner, transferred]);
    expect(transferred).toHaveStyleRule('bottom', '85px');

    unmount();

    expect(previousRegistry.current).toHaveLength(0);
    expect(nextRegistry.current).toHaveLength(0);
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('should keep one registration per mounted toast through StrictMode effect replay', () => {
    const registryRef = React.createRef();
    const onDismiss = jest.fn();
    const { getByTestId, unmount } = render(
      <React.StrictMode>
        {providerTree(
          ['strict-first', 'strict-second'],
          registryRef,
          onDismiss
        )}
      </React.StrictMode>
    );
    const registry = registryRef.current;
    const first = getByTestId('strict-first');
    const second = getByTestId('strict-second');

    expect(registry.current).toHaveLength(2);
    expect(registry.current).toEqual([first, second]);
    expect(first).toHaveStyleRule('bottom', '20px');
    expect(second).toHaveStyleRule('bottom', '85px');

    unmount();

    expect(registry.current).toHaveLength(0);
    expect(onDismiss).not.toHaveBeenCalled();
  });
});
