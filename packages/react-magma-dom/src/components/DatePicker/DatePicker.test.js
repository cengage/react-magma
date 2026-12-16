import React from 'react';

import { act, render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  addDays,
  addMonths,
  addWeeks,
  endOfWeek,
  format,
  getDay,
  isSameDay,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
  subWeeks,
} from 'date-fns';
import * as es from 'date-fns/locale/es';
import { transparentize } from 'polished';

import { I18nContext } from '../../i18n';
import { defaultI18n } from '../../i18n/default';
import { magma } from '../../theme/magma';
import { Button } from '../Button';
import { Modal } from '../Modal';

import { DatePicker } from '.';

const ClearingTheDate = args => {
  const [chosenDate, setChosenDate] = React.useState(undefined);

  function handleDateChange(newChosenDate) {
    setChosenDate(newChosenDate);
  }

  return (
    <div>
      <p>
        <strong>Chosen Date: </strong>
        {chosenDate && (
          <span>
            {`${
              chosenDate.getMonth() + 1
            }/${chosenDate.getDate()}/${chosenDate.getFullYear()}`}
          </span>
        )}
      </p>
      <DatePicker
        {...args}
        onDateChange={handleDateChange}
        onChange={() => {}}
        value={chosenDate}
        isClearable
      />
      <br />
      <Button onClick={() => handleDateChange(null)}>Clear Date</Button>
    </div>
  );
};

const labelText = 'Date Picker Label';

const errorMessage = 'Error message';
const helperMessage = 'Helper message';

describe('Date Picker', () => {
  describe('disabled calendar', () => {
    it.each([false, true])(
      'should close without changing the date and stay closed after enabling (isDateFieldInput: %s)',
      async isDateFieldInput => {
        const onChange = jest.fn();
        const onDateChange = jest.fn();
        const props = {
          defaultDate: new Date(2026, 10, 12),
          isDateFieldInput,
          labelText,
          onChange,
          onDateChange,
        };
        const { getByLabelText, getByRole, queryByRole, rerender } = render(
          <DatePicker {...props} />
        );

        onChange.mockClear();
        onDateChange.mockClear();
        await userEvent.click(getByLabelText('Toggle Calendar Widget'));
        expect(getByRole('dialog')).toBeVisible();
        expect(
          getByRole('button', { name: 'Monday, November 16th 2026' })
        ).toBeVisible();

        rerender(<DatePicker {...props} disabled />);

        expect(queryByRole('dialog')).not.toBeInTheDocument();
        expect(getByLabelText('Toggle Calendar Widget')).toBeDisabled();
        expect(onChange).not.toHaveBeenCalled();
        expect(onDateChange).not.toHaveBeenCalled();

        rerender(<DatePicker {...props} />);

        expect(queryByRole('dialog')).not.toBeInTheDocument();
        await userEvent.click(getByLabelText('Toggle Calendar Widget'));
        expect(
          getByRole('button', {
            name: 'Thursday, November 12th 2026 (Selected)',
          })
        ).toBeVisible();
        await userEvent.click(
          getByRole('button', { name: 'Monday, November 16th 2026' })
        );

        expect(onChange).toHaveBeenCalled();
        expect(onDateChange).toHaveBeenCalledWith(
          new Date(2026, 10, 16),
          expect.anything()
        );
      }
    );

    it.each(['{Enter}', ' '])(
      'should not select a focused day with %s after disabling',
      async key => {
        const onChange = jest.fn();
        const props = {
          defaultDate: new Date(2026, 10, 12),
          labelText,
          onChange,
        };
        const { getByLabelText, getByRole, rerender } = render(
          <DatePicker {...props} />
        );

        await userEvent.click(getByLabelText('Toggle Calendar Widget'));
        act(() => {
          getByRole('button', { name: 'Monday, November 16th 2026' }).focus();
        });
        rerender(<DatePicker {...props} disabled />);
        await userEvent.keyboard(key);

        expect(onChange).not.toHaveBeenCalled();
        expect(getByLabelText(labelText)).toHaveValue('11/12/2026');
      }
    );

    it.each([false, true])(
      'should respect disabled changes when opening through apiRef (initially disabled: %s)',
      async initiallyDisabled => {
        const apiRef = React.createRef();
        const props = {
          apiRef,
          defaultDate: new Date(2026, 10, 12),
          labelText,
        };
        const { queryByRole, rerender } = render(
          <DatePicker {...props} disabled={initiallyDisabled} />
        );

        rerender(<DatePicker {...props} disabled />);
        act(() => {
          apiRef.current.openDatePickerManually();
        });
        expect(queryByRole('dialog')).not.toBeInTheDocument();

        rerender(<DatePicker {...props} />);
        expect(queryByRole('dialog')).not.toBeInTheDocument();
        act(() => {
          apiRef.current.openDatePickerManually();
        });
        expect(queryByRole('dialog')).toBeVisible();
      }
    );

    it('should still allow a parent to enable and open the calendar in a layout effect', () => {
      function Example({ disabled }) {
        const apiRef = React.useRef();

        React.useLayoutEffect(() => {
          if (!disabled) {
            apiRef.current.openDatePickerManually();
          }
        }, [disabled]);

        return (
          <DatePicker
            apiRef={apiRef}
            disabled={disabled}
            labelText={labelText}
          />
        );
      }

      const { getByRole, rerender } = render(<Example disabled />);

      rerender(<Example disabled={false} />);

      expect(getByRole('dialog')).toBeVisible();
    });

    it('should still accept controlled value updates while disabled', () => {
      const onChange = jest.fn();
      const { getByLabelText, rerender } = render(
        <DatePicker
          disabled
          labelText={labelText}
          value={new Date(2026, 10, 12)}
          onChange={onChange}
        />
      );

      rerender(
        <DatePicker
          disabled
          labelText={labelText}
          value={new Date(2026, 10, 16)}
          onChange={onChange}
        />
      );

      expect(getByLabelText(labelText)).toHaveValue('11/16/2026');
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should keep the enabled calendar interactive during a suspended disabled transition', async () => {
      const pending = new Promise(() => {});
      const suspend = jest.fn();

      function Suspend({ when }) {
        if (when) {
          suspend();
          throw pending;
        }

        return null;
      }

      function Example() {
        const [disabled, setDisabled] = React.useState(false);

        return (
          <>
            <Button
              onClick={() => React.startTransition(() => setDisabled(true))}
            >
              Disable in transition
            </Button>
            <React.Suspense fallback={<div>Loading</div>}>
              <DatePicker
                disabled={disabled}
                labelText={labelText}
                defaultDate={new Date(2026, 10, 12)}
              />
              <Suspend when={disabled} />
            </React.Suspense>
          </>
        );
      }

      const { getByText, getByLabelText, getByRole, queryByText } = render(
        <Example />
      );

      await userEvent.click(getByText('Disable in transition'));

      expect(suspend).toHaveBeenCalled();
      expect(queryByText('Loading')).not.toBeInTheDocument();
      expect(getByLabelText('Toggle Calendar Widget')).toBeEnabled();

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(getByRole('dialog')).toBeVisible();
    });
  });

  it('should use the updated regular calendar container colors', () => {
    const { getByTestId } = render(<DatePicker labelText={labelText} />);
    const calendar = getByTestId('calendarContainer');

    expect(calendar).toHaveStyleRule(
      'border',
      `1px solid ${magma.colors.neutral200}`
    );
    expect(calendar).toHaveStyleRule('color', magma.colors.brand.navy);
    expect(calendar).toHaveStyleRule(
      'box-shadow',
      '0 2px 6px 0 rgba(0, 0, 0, 0.1)'
    );
  });

  it('should use the updated inverse calendar border', () => {
    const { getByTestId } = render(
      <DatePicker isInverse labelText={labelText} />
    );

    expect(getByTestId('calendarContainer')).toHaveStyleRule(
      'border',
      `1px solid ${magma.colors.neutral800}`
    );
  });

  it('should find element by testId', async () => {
    const testId = 'test-id';
    const { getByTestId } = render(
      <DatePicker labelText="Date Picker Label" testId={testId} />
    );

    await waitFor(() => {
      expect(getByTestId(testId)).toBeInTheDocument();
    });
  });

  it('should render an input', async () => {
    const { getByLabelText } = render(
      <DatePicker labelText="Date Picker Label" />
    );

    await waitFor(() => {
      expect(getByLabelText('Date Picker Label')).not.toBeNull();
      expect(getByLabelText('Date Picker Label')).toHaveAttribute(
        'placeholder',
        'mm/dd/yyyy'
      );
    });
  });

  it('should render with a default date', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const { getByLabelText } = render(
      <DatePicker defaultDate={defaultDate} labelText="Date Picker Label" />
    );

    await waitFor(() => {
      expect(getByLabelText('Date Picker Label')).toHaveAttribute(
        'value',
        format(defaultDate, 'MM/dd/yyyy')
      );
    });
  });

  it('should render a Clear icon if isClearable prop is true', async () => {
    const valueDate = new Date(2019, 0, 23);
    const { getByTestId } = render(
      <DatePicker value={valueDate} isClearable labelText="Date Picker Label" />
    );

    await waitFor(() => {
      expect(getByTestId('clear-button')).toBeInTheDocument();
    });
  });

  it('should clear input and Chosen Date value after clicking on isClearable X button', async () => {
    const valueDate = new Date(2025, 8, 1);
    const day =
      format(valueDate, 'dd')[0] === '0'
        ? format(valueDate, 'dd')[1]
        : format(valueDate, 'dd');
    const chosenDate = `${
      valueDate.getMonth() + 2
    }/${valueDate.getDate()}/${valueDate.getFullYear()}`;

    const { getByText, getAllByText, getByTestId, getByLabelText } = render(
      <ClearingTheDate labelText={labelText} defaultDate={valueDate} />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getAllByText(day)[1]).toBeInTheDocument();
    await userEvent.click(getAllByText(day)[1]);

    expect(getByText('Chosen Date:').nextSibling.innerHTML).toEqual(chosenDate);

    await userEvent.click(getByTestId('clear-button'));

    expect(getByLabelText('Date Picker Label')).toHaveAttribute('value', '');
    expect(getByText('Chosen Date:').nextSibling).not.toBeInTheDocument();
  });

  it('should clear input and Chosen Date value after clicking on Clear Date button', async () => {
    const valueDate = new Date(2025, 6, 1);
    const day =
      format(valueDate, 'dd')[0] === '0'
        ? format(valueDate, 'dd')[1]
        : format(valueDate, 'dd');
    const chosenDate = `${
      valueDate.getMonth() + 2
    }/${valueDate.getDate()}/${valueDate.getFullYear()}`;

    const { getByText, getAllByText, getByLabelText } = render(
      <ClearingTheDate labelText={labelText} defaultDate={valueDate} />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getAllByText(day)[1]).toBeInTheDocument();
    await userEvent.click(getAllByText(day)[1]);

    expect(getByText('Chosen Date:').nextSibling.innerHTML).toEqual(chosenDate);

    await userEvent.click(getByText('Clear Date').parentElement);

    expect(getByLabelText('Date Picker Label')).toHaveAttribute('value', '');
    expect(getByText('Chosen Date:').nextSibling).not.toBeInTheDocument();
  });

  it('should set the value to the date in the value prop', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const valueDate = new Date(2019, 0, 23);

    const { getByLabelText } = render(
      <DatePicker
        defaultDate={defaultDate}
        labelText="Date Picker Label"
        value={valueDate}
      />
    );

    await waitFor(() => {
      expect(getByLabelText('Date Picker Label')).toHaveAttribute(
        'value',
        format(valueDate, 'MM/dd/yyyy')
      );
    });
  });

  it('should not set the value to the date if it is before the minDate', async () => {
    const valueDate = new Date(2019, 0, 23);
    const minDate = new Date(2020, 0, 10);

    const { getByLabelText } = render(
      <DatePicker
        labelText="Date Picker Label"
        value={valueDate}
        minDate={minDate}
      />
    );

    waitFor(() => {
      expect(getByLabelText('Date Picker Label')).toHaveAttribute('value', '');
    });
  });

  it('should not allow to navigate through inactive days', async () => {
    const minDate = new Date(2020, 0, 10);
    const valueDate = new Date(2020, 0, 11);
    const monthYear = format(valueDate, 'MMMM yyyy');
    const [month, year] = monthYear.split(' ');

    const { getByText, getByRole } = render(
      <DatePicker minDate={minDate} value={valueDate} />
    );

    expect(getByText(month)).toBeInTheDocument();
    expect(getByText(year)).toBeInTheDocument();

    const selectedDateButton = getByText(11);
    const button = getByRole('button');

    await act(async () => {
      await userEvent.click(button);
    });

    expect(selectedDateButton).toBeInTheDocument();
    await waitFor(() => expect(selectedDateButton).toHaveFocus());

    await act(async () => {
      await userEvent.keyboard('[ArrowLeft]');
    });

    expect(selectedDateButton).not.toHaveFocus();

    const startDateButton = getByText(10);

    expect(startDateButton).toBeInTheDocument();
    expect(startDateButton).toHaveFocus();

    await act(async () => {
      await userEvent.keyboard('[ArrowUp]');
      await userEvent.keyboard('[ArrowLeft]');
    });

    expect(startDateButton).toHaveFocus();

    await act(async () => {
      await userEvent.keyboard('[ArrowRight]');
    });

    expect(startDateButton).not.toHaveFocus();
    expect(selectedDateButton).toHaveFocus();

    await act(async () => {
      await userEvent.keyboard('[ArrowDown]');
    });

    expect(getByText(18)).toHaveFocus();
  });

  it('should lock focus inside', async () => {
    const valueDate = new Date(2020, 0, 1);

    const { getByRole, getAllByText } = render(
      <DatePicker value={valueDate} />
    );

    const selectedDateButton = getAllByText(1)[0];
    const button = getByRole('button');

    await userEvent.click(button);

    expect(selectedDateButton).toBeInTheDocument();
    await waitFor(() => expect(selectedDateButton).toHaveFocus());

    for (let i = 0; i < 8; i++) {
      await userEvent.tab();
    }

    expect(selectedDateButton).toHaveFocus();
  }, 10000);

  it('should not set the value to the date if it is after the maxDate', async () => {
    const valueDate = new Date(2020, 0, 23);
    const maxDate = new Date(2020, 0, 10);

    const { getByLabelText } = render(
      <DatePicker
        labelText="Date Picker Label"
        value={valueDate}
        maxDate={maxDate}
      />
    );

    await waitFor(() => {
      expect(getByLabelText('Date Picker Label')).toHaveAttribute('value', '');
    });
  });

  it('should keep the user inputted date in the input even if it is before the minDate', async () => {
    const valueDate = '01/20/2020';
    const minDate = '02/02/2020';
    const defaultDate = '02/20/2020';

    const { getByLabelText } = render(
      <DatePicker
        labelText={labelText}
        minDate={minDate}
        defaultDate={defaultDate}
      />
    );

    const datePickerInput = getByLabelText('Date Picker Label');

    expect(datePickerInput).toHaveAttribute('value', defaultDate);

    // Clear the input completely first
    await userEvent.clear(datePickerInput);

    // Type the new value
    await userEvent.type(datePickerInput, valueDate);

    expect(datePickerInput).toHaveAttribute('value', valueDate);

    act(() => {
      getByLabelText('Toggle Calendar Widget').focus();
    });

    expect(datePickerInput).not.toHaveFocus();
    expect(datePickerInput).toHaveAttribute('value', valueDate);
  });

  it('should keep the user inputted date in the input even if it is before the maxDate', async () => {
    const valueDate = '03/20/2020';
    const maxDate = '02/02/2020';
    const defaultDate = '01/20/2020';

    const { getByLabelText } = render(
      <DatePicker
        labelText={labelText}
        maxDate={maxDate}
        defaultDate={defaultDate}
      />
    );

    const datePickerInput = getByLabelText('Date Picker Label');
    expect(datePickerInput).toHaveAttribute('value', defaultDate);

    await userEvent.type(
      getByLabelText(labelText),
      `{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}{backspace}${valueDate}`
    );

    expect(datePickerInput).toHaveAttribute('value', valueDate);

    act(() => {
      getByLabelText('Toggle Calendar Widget').focus();
    });

    expect(datePickerInput).not.toHaveFocus();
    expect(datePickerInput).toHaveAttribute('value', valueDate);
  });

  it('should disable a date the does not fall in the min and max date range', async () => {
    const minDate = new Date(2020, 0, 5);
    const maxDate = new Date(2020, 0, 10);

    const { container, getAllByText } = render(
      <DatePicker
        labelText="Date Picker Label"
        minDate={minDate}
        maxDate={maxDate}
      />
    );

    await waitFor(() => {
      container.querySelector('table').focus();
    });

    expect(getAllByText('1')[0]).toHaveAttribute('aria-disabled');
    expect(getAllByText('12')[0]).toHaveAttribute('aria-disabled');
  });

  it('should render custom placeholder text', async () => {
    const customPlaceholder = 'Custom text';
    const { getByLabelText } = render(
      <DatePicker
        placeholder={customPlaceholder}
        labelText="Date Picker Label"
      />
    );

    await waitFor(() => {
      expect(getByLabelText('Date Picker Label')).toHaveAttribute(
        'placeholder',
        customPlaceholder
      );
    });
  });

  it('should render a helper message on the date picker input', async () => {
    const { getAllByText } = render(
      <DatePicker labelText="Date Picker Label" helperMessage={helperMessage} />
    );

    await waitFor(() => {
      expect(getAllByText(helperMessage)).not.toBeNull();
    });
  });

  it('should render an error message on the date picker input', async () => {
    const { getAllByText } = render(
      <DatePicker labelText="Date Picker Label" errorMessage={errorMessage} />
    );

    await waitFor(() => {
      expect(getAllByText(errorMessage)).not.toBeNull();
    });
  });

  it('should require the date picker input', async () => {
    const { getByLabelText } = render(
      <DatePicker labelText={labelText} required />
    );

    await waitFor(() => {
      expect(getByLabelText(labelText)).toHaveAttribute('required');
    });
  });

  it('should watch for input change', async () => {
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    const { getByLabelText } = render(
      <DatePicker
        labelText={labelText}
        onChange={onChange}
        onInputChange={onInputChange}
      />
    );

    await userEvent.type(getByLabelText(labelText), 'new value');

    expect(onChange).toHaveBeenCalled();
    expect(onInputChange).toHaveBeenCalled();
  });

  it('should call passed in handle focus function', async () => {
    const onInputFocus = jest.fn();

    const { findByLabelText } = render(
      <DatePicker labelText={labelText} onInputFocus={onInputFocus} />
    );
    const datePickerInput = await findByLabelText(labelText);

    act(() => {
      datePickerInput.focus();
    });

    expect(onInputFocus).toHaveBeenCalled();
  });

  it('should call passed in handle blur function', async () => {
    const onInputBlur = jest.fn();

    const { findByLabelText } = render(
      <DatePicker labelText={labelText} onInputBlur={onInputBlur} />
    );

    const datePickerInput = await findByLabelText(labelText);
    const toggleButton = await findByLabelText('Toggle Calendar Widget');

    act(() => {
      datePickerInput.focus();
      toggleButton.focus();
    });

    expect(onInputBlur).toHaveBeenCalled();
  });

  it('should change the focused date and call on change on blur if the typed in date is a valid date', async () => {
    const onChange = jest.fn();
    const { findByLabelText, getAllByText } = render(
      <DatePicker labelText={labelText} onChange={onChange} />
    );

    const datePickerInput = await findByLabelText(labelText);
    const toggleButton = await findByLabelText('Toggle Calendar Widget');

    act(() => {
      datePickerInput.focus();
    });

    await userEvent.type(datePickerInput, '1/1/1991');

    act(() => {
      toggleButton.focus();
    });

    expect(onChange).toHaveBeenCalled();

    await userEvent.click(toggleButton);

    expect(
      getAllByText(new Date(1991, 0, 1).getDate().toString())[0]
    ).not.toHaveStyleRule('border-color', 'transparent');
  });

  it('should handle a date lower than the year 1000', async () => {
    const onChange = jest.fn();
    const { findByLabelText, getAllByText } = render(
      <DatePicker labelText={labelText} onChange={onChange} />
    );

    const datePickerInput = await findByLabelText(labelText);
    const toggleButton = await findByLabelText('Toggle Calendar Widget');

    act(() => {
      datePickerInput.focus();
    });

    await userEvent.type(datePickerInput, '1/1/0123');

    act(() => {
      toggleButton.focus();
    });

    expect(onChange).toHaveBeenCalled();

    await userEvent.click(toggleButton);

    expect(
      getAllByText(new Date(123, 0, 1).getDate().toString())[0]
    ).not.toHaveStyleRule('border-color', 'transparent');
  });

  it('should open the calendar month when the icon button is clicked', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const { getByLabelText, getByTestId } = render(
      <DatePicker defaultDate={defaultDate} labelText="Date Picker Label" />
    );

    expect(getByTestId('calendarContainer')).toHaveStyleRule('display', 'none');

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getByTestId('calendarContainer')).toHaveStyleRule(
      'display',
      'block'
    );
  });

  it('should focus the calendar header when the calendar is opened with no chosen date', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const monthYear = format(defaultDate, 'MMMM yyyy');
    const [month, year] = monthYear.split(' ');
    const { getByLabelText, getByTestId } = render(
      <DatePicker labelText="Date Picker Label" />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    const monthElement = getByTestId('month-picker');
    const yearElement = getByTestId('year-picker');

    expect(monthElement).toBeInTheDocument(document.activeElement);
    expect(monthElement).toBeInTheDocument(month);
    expect(yearElement).toBeInTheDocument(year);
  });

  it('should focus the chosen date when the calendar is opened', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const { getByLabelText, getByText } = render(
      <DatePicker defaultDate={defaultDate} labelText="Date Picker Label" />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    await waitFor(() => expect(getByText('17')).toBe(document.activeElement));
  });

  it('should focus on today when none valid date in input', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const now = new Date();
    const [month, year] = format(now, 'MMMM yyyy').split(' ');
    const { getByLabelText, getByText, container } = render(
      <DatePicker defaultDate={defaultDate} labelText={labelText} />
    );

    act(() => {
      getByLabelText(labelText).focus();
    });

    await userEvent.type(getByLabelText(labelText), '12');

    act(() => {
      getByLabelText('Toggle Calendar Widget').focus();
    });

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getByText(month)).not.toBeNull();
    expect(getByText(year)).not.toBeNull();

    const todayElement = container.querySelector('[aria-current="date"]');
    await waitFor(() => expect(todayElement).toHaveFocus());
  });

  it('should focus on min date when it min date after today', async () => {
    const minDate = new Date(2030, 0, 17);
    const focusedDay = minDate.getDate();
    const { getByLabelText, getByText } = render(
      <DatePicker minDate={minDate} labelText={labelText} />
    );

    act(() => {
      getByLabelText('Toggle Calendar Widget').focus();
    });

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    await waitFor(() => expect(getByText(focusedDay)).toHaveFocus());
  });

  it('should go to the previous month when the previous month button is clicked', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const { getByLabelText, getAllByText } = render(
      <DatePicker defaultDate={defaultDate} labelText={labelText} />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getAllByText(/january/i)[0]).toBeInTheDocument();

    await userEvent.click(getByLabelText(/Navigate back/i));

    expect(getAllByText(/december/i)[0]).toBeInTheDocument();
  });

  it('should go to the next month when the next month button is clicked', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const { getByLabelText, getAllByText } = render(
      <DatePicker defaultDate={defaultDate} labelText={labelText} />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getAllByText(/january/i)[0]).toBeInTheDocument();

    await userEvent.click(getByLabelText(/Navigate forward/i));

    expect(getAllByText(/february/i)[0]).toBeInTheDocument();
  });

  it('should close the calendar when the close button is clicked', async () => {
    const { container, getByLabelText, getByTestId } = render(
      <DatePicker labelText="Date Picker Label" />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    await userEvent.click(getByLabelText(/close calendar/i));

    expect(getByTestId('calendarContainer')).toHaveStyleRule('display', 'none');
    expect(document.activeElement).toBe(container.querySelector('button'));
  });

  it('should close the calendar when there is an input change', async () => {
    const { getByLabelText, getByTestId } = render(
      <DatePicker labelText="Date Picker Label" />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getByTestId('calendarContainer')).not.toHaveStyleRule(
      'display',
      'none'
    );

    await userEvent.type(getByLabelText('Date Picker Label'), '12');

    expect(getByTestId('calendarContainer')).toHaveStyleRule('display', 'none');
  });

  it('should close the calendar month when the escape key is pressed', async () => {
    const defaultDate = new Date(2019, 0, 17);
    const { getByLabelText, getByTestId } = render(
      <DatePicker defaultDate={defaultDate} labelText="Date Picker Label" />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    expect(getByTestId('calendarContainer')).toHaveStyleRule(
      'display',
      'block'
    );

    await userEvent.keyboard('{Escape}');

    expect(getByTestId('calendarContainer')).toHaveStyleRule('display', 'none');
  });

  it('inside a modal, should close the calendar month when no date is selected and the escape key is pressed, and retain the active modal', async () => {
    const { getByTestId, getByLabelText } = render(
      <Modal testId="modal" isOpen>
        <DatePicker labelText="Date Picker inside a modal" />
      </Modal>
    );

    const calendarButton = getByLabelText('Toggle Calendar Widget');

    await userEvent.click(calendarButton);

    expect(getByTestId('calendarContainer')).toHaveStyleRule(
      'display',
      'block'
    );

    await waitFor(() =>
      expect(getByTestId('calendarContainer')).toContainElement(
        document.activeElement
      )
    );

    await userEvent.keyboard('{Escape}');

    expect(getByTestId('calendarContainer')).toHaveStyleRule('display', 'none');
    expect(getByTestId('modal')).toBeInTheDocument();
  });

  it('inside a modal, should close the calendar month when date is selected and the escape key is pressed, and retain the active modal', async () => {
    const { getByTestId, getByLabelText } = render(
      <Modal testId="modal" isOpen>
        <DatePicker labelText="Date Picker inside a modal" />
      </Modal>
    );

    const calendarButton = getByLabelText('Toggle Calendar Widget');

    await userEvent.click(calendarButton);

    expect(getByTestId('calendarContainer')).toHaveStyleRule(
      'display',
      'block'
    );

    await userEvent.type(getByLabelText('Date Picker inside a modal'), '12');
    await userEvent.click(calendarButton);
    await userEvent.keyboard('{Escape}');

    expect(getByTestId('calendarContainer')).toHaveStyleRule('display', 'none');
    expect(getByTestId('modal')).toBeInTheDocument();
  });

  it('should default to the min date when it is later than today', async () => {
    const now = new Date();
    const minDate = format(addMonths(now, 2), 'MM/dd/yyyy');
    const monthYear = format(addMonths(now, 2), 'MMMM yyyy');
    const [month, year] = monthYear.split(' ');

    const { getByLabelText, getByTestId } = render(
      <DatePicker minDate={minDate} labelText="Date Picker Label" />
    );

    await userEvent.click(getByLabelText('Toggle Calendar Widget'));

    const monthElement = getByTestId('month-picker');
    const yearElement = getByTestId('year-picker');

    expect(monthElement).toBeInTheDocument(document.activeElement);
    expect(monthElement).toBeInTheDocument(month);
    expect(yearElement).toBeInTheDocument(year);
  });

  it('should handle a day click', async () => {
    const onChange = jest.fn();
    const onDateChange = jest.fn();
    const defaultDate = new Date();
    const { getAllByText, container } = render(
      <DatePicker
        defaultDate={defaultDate}
        labelText={labelText}
        onChange={onChange}
        onDateChange={onDateChange}
      />
    );

    act(() => {
      container.querySelector('table').focus();
    });

    await userEvent.click(getAllByText(defaultDate.getDate().toString())[0]);

    expect(onDateChange).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalled();
  });

  describe('on key down press', () => {
    it('types in the input if you type anything other than the question mark key', async () => {
      const defaultDate = new Date();
      const { getByLabelText, queryByRole } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      const datePickerInput = getByLabelText(labelText);

      act(() => {
        datePickerInput.focus();
      });

      await userEvent.type(datePickerInput, 'abc123');

      expect(queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('does not update focused date if date is not focused', async () => {
      const defaultDate = new Date();
      const { getByLabelText, getAllByText, container } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      const nextMonthButton = getByLabelText(/Navigate forward/i);

      act(() => {
        nextMonthButton.focus();
      });

      await userEvent.keyboard('{ArrowUp}');

      act(() => {
        container.querySelector('table').focus();
      });

      expect(
        getAllByText(defaultDate.getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('ArrowUp', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{ArrowUp}');

      expect(
        getAllByText(subWeeks(defaultDate, 1).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('ArrowLeft', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{ArrowLeft}');

      expect(
        getAllByText(subDays(defaultDate, 1).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('Home', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{Home}');

      expect(
        getAllByText(startOfWeek(defaultDate, 1).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('PageUp', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{PageUp}');

      expect(
        getAllByText(subMonths(defaultDate, 1).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('PageDown', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{PageDown}');

      expect(
        getAllByText(addMonths(defaultDate, 1).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('ArrowDown', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{ArrowDown}');

      expect(
        getAllByText(addWeeks(defaultDate, 1).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('ArrowRight', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{ArrowRight}');

      expect(
        getAllByText(addDays(defaultDate, 1).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('End', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{End}');

      expect(
        getAllByText(endOfWeek(defaultDate).getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });

    it('Escape', async () => {
      const defaultDate = new Date();
      const { getByLabelText, container } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.tab();
      await userEvent.tab();
      await userEvent.tab();
      await userEvent.keyboard('{Escape}');

      expect(container.querySelector('table')).not.toBeVisible();
      expect(document.activeElement).toBe(container.querySelector('button'));
    });

    it('Escape without focus', async () => {
      const defaultDate = new Date();
      const { container } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      act(() => {
        container.querySelector('input').focus();
      });

      await userEvent.keyboard('{Escape}');

      expect(container.querySelector('table')).not.toBeVisible();
    });

    describe('Focus returns to the calendar toggle button, not the clear button', () => {
      it('Escape returns focus to the toggle button after a date has been selected, with isClearable', async () => {
        const { getByLabelText, getAllByText } = render(
          <DatePicker isClearable labelText={labelText} />
        );

        const toggleButton = getByLabelText('Toggle Calendar Widget');

        await userEvent.click(toggleButton);
        await userEvent.click(getAllByText('15')[0]);

        await userEvent.click(toggleButton);
        await userEvent.keyboard('{Escape}');

        expect(toggleButton).toHaveFocus();
      });

      it('Close button returns focus to the toggle button after a date has been selected, with isClearable', async () => {
        const { getByLabelText, getAllByText } = render(
          <DatePicker isClearable labelText={labelText} />
        );

        const toggleButton = getByLabelText('Toggle Calendar Widget');

        await userEvent.click(toggleButton);
        await userEvent.click(getAllByText('15')[0]);

        await userEvent.click(toggleButton);
        await userEvent.click(getByLabelText('Close Calendar Widget'));

        expect(toggleButton).toHaveFocus();
      });

      it('does not throw and refocuses the toggle button after selecting a date, clearing it, then pressing Escape', async () => {
        const { getByLabelText, getAllByText, getByTestId } = render(
          <DatePicker isClearable labelText={labelText} />
        );

        const toggleButton = getByLabelText('Toggle Calendar Widget');

        await userEvent.click(toggleButton);
        await userEvent.click(getAllByText('15')[0]);

        await userEvent.click(getByTestId('clear-button'));

        await userEvent.click(toggleButton);
        await userEvent.keyboard('{Escape}');

        expect(toggleButton).toHaveFocus();
      });
    });

    it('Enter', async () => {
      const defaultDate = new Date();
      const { getByLabelText, container } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{Enter}');

      expect(
        isSameDay(new Date(container.querySelector('input').value), defaultDate)
      ).toBeTruthy();
    });

    it('Spacebar', async () => {
      const defaultDate = new Date();
      const { getByLabelText, container } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{Space}');

      expect(
        isSameDay(new Date(container.querySelector('input').value), defaultDate)
      ).toBeTruthy();
    });

    it('does not update the focused date if a bad key press occurs', async () => {
      const defaultDate = new Date();
      const { getAllByText, getByLabelText } = render(
        <DatePicker defaultDate={defaultDate} labelText={labelText} />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      await userEvent.keyboard('{f}');

      expect(
        getAllByText(defaultDate.getDate().toString())[0]
      ).not.toHaveStyleRule('border-color', 'transparent');
    });
  });

  describe('i18n', () => {
    it('formats dates with the locale', async () => {
      const { getByLabelText, getByTestId } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            locale: es,
          }}
        >
          <DatePicker labelText="Spanish" defaultDate={new Date(2020, 3, 10)} />
        </I18nContext.Provider>
      );

      const monthElement = getByTestId('month-picker');
      const yearElement = getByTestId('year-picker');

      await waitFor(() => {
        expect(monthElement).toBeInTheDocument('Abril');
        expect(yearElement).toBeInTheDocument('2020');
        expect(
          getByLabelText(`Navigate back one month marzo 2020`)
        ).toBeInTheDocument();
        expect(
          getByLabelText(`Navigate forward one month mayo 2020`)
        ).toBeInTheDocument();
      });
    });

    it('min days string in the i18n context', async () => {
      const short = {
        sunday: 'i18nSun',
        monday: 'i18nMon',
        tuesday: 'i18nTue',
        wednesday: 'i18nWed',
        thursday: 'i18nThu',
        friday: 'i18nFri',
        saturday: 'i18nSat',
      };
      const { getByText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            days: {
              ...defaultI18n.days,
              short,
            },
          }}
        >
          <DatePicker labelText="Spanish" />
        </I18nContext.Provider>
      );

      await waitFor(() => {
        expect(getByText(short.sunday)).toBeInTheDocument();
        expect(getByText(short.monday)).toBeInTheDocument();
        expect(getByText(short.tuesday)).toBeInTheDocument();
        expect(getByText(short.wednesday)).toBeInTheDocument();
        expect(getByText(short.thursday)).toBeInTheDocument();
        expect(getByText(short.friday)).toBeInTheDocument();
        expect(getByText(short.saturday)).toBeInTheDocument();
      });
    });

    it('previous and next month aria labels override', async () => {
      const { getByLabelText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            datePicker: {
              ...defaultI18n.datePicker,
              previousMonthAriaLabel: 'I am previous',
              nextMonthAriaLabel: 'I am next',
            },
          }}
        >
          <DatePicker labelText="Spanish" />
        </I18nContext.Provider>
      );

      await waitFor(() => {
        expect(getByLabelText(/i am previous/i)).toBeInTheDocument();
        expect(getByLabelText(/i am next/i)).toBeInTheDocument();
      });
    });

    it('help button aria label override', async () => {
      const { getByLabelText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            datePicker: {
              ...defaultI18n.datePicker,
              helpModal: {
                ...defaultI18n.datePicker.helpModal,
                helpButtonAriaLabel: 'I am the help button',
              },
            },
          }}
        >
          <DatePicker labelText="Spanish" />
        </I18nContext.Provider>
      );

      await waitFor(() => {
        expect(getByLabelText(/i am the help button/i)).toBeInTheDocument();
      });
    });

    it('calendar close aria label override', async () => {
      const { getByLabelText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            datePicker: {
              ...defaultI18n.datePicker,
              calendarCloseAriaLabel: 'I am the close button',
            },
          }}
        >
          <DatePicker labelText="Spanish" />
        </I18nContext.Provider>
      );

      await waitFor(() => {
        expect(getByLabelText(/i am the close button/i)).toBeInTheDocument();
      });
    });

    it('start of week override', async () => {
      const { container } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            datePicker: {
              ...defaultI18n.datePicker,
              startOfWeek: 'wednesday',
            },
          }}
        >
          <DatePicker
            defaultDate={new Date(2020, 0, 10)}
            labelText="Start of Week"
          />
        </I18nContext.Provider>
      );

      const startOfMonthDate = startOfMonth(new Date(2020, 0, 10));
      const firstDayOfMonthDayOfWeek = getDay(startOfMonthDate);

      const allRows = container.querySelectorAll('tr');
      const dayRow = allRows[0];
      const firstDayOfMonthElement =
        allRows[1].children[firstDayOfMonthDayOfWeek - 3];

      await waitFor(() => {
        expect(dayRow.children[0].textContent).toEqual('Wed');
        expect(firstDayOfMonthElement.textContent).toEqual('1');
      });
    });
  });

  describe('Date formats', () => {
    it('supports dd/MM/yyyy format', async () => {
      const defaultDate = new Date(2022, 6, 24);
      const selectDate = new Date(2022, 6, 27);
      const label = 'dd/MM/yyyy Date Picker';
      const { getByLabelText, getAllByText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'dd/MM/yyyy',
          }}
        >
          <DatePicker labelText={label} defaultDate={defaultDate} />
        </I18nContext.Provider>
      );

      const datePickerInput = getByLabelText(label);
      const calendar = getByLabelText('Toggle Calendar Widget');

      expect(datePickerInput).toHaveAttribute('placeholder', 'dd/mm/yyyy');

      await userEvent.click(calendar);
      await userEvent.click(getAllByText(selectDate.getDate().toString())[1]);
      act(() => {
        datePickerInput.blur();
      });
      expect(datePickerInput).toHaveAttribute('value', '27/07/2022');
    });

    it('supports yyyy/MM/dd format', async () => {
      const defaultDate = new Date(2022, 7, 25);
      const selectDate = new Date(2022, 7, 30);
      const label = 'yyyy/MM/dd Date Picker';
      const { getByText, getByLabelText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'yyyy/MM/dd',
          }}
        >
          <DatePicker labelText={label} defaultDate={defaultDate} />
        </I18nContext.Provider>
      );

      const datePickerInput = getByLabelText(label);
      const calendar = getByLabelText('Toggle Calendar Widget');

      expect(datePickerInput).toHaveAttribute('placeholder', 'yyyy/mm/dd');

      await userEvent.click(calendar);
      await userEvent.click(getByText(selectDate.getDate().toString()));

      act(() => {
        datePickerInput.blur();
      });

      expect(datePickerInput).toHaveAttribute('value', '2022/08/30');
    });

    it('supports yyyy/dd/MM format', async () => {
      const defaultDate = new Date(2022, 8, 1);
      const selectDate = new Date(2022, 8, 29);
      const label = 'yyyy/dd/MM Date Picker';
      const { getByLabelText, getAllByText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'yyyy/dd/MM',
          }}
        >
          <DatePicker labelText={label} defaultDate={defaultDate} />
        </I18nContext.Provider>
      );

      const datePickerInput = getByLabelText(label);
      const calendar = getByLabelText('Toggle Calendar Widget');

      expect(datePickerInput).toHaveAttribute('placeholder', 'yyyy/dd/mm');

      await userEvent.click(calendar);
      await userEvent.click(getAllByText(selectDate.getDate().toString())[1]);

      act(() => {
        datePickerInput.blur();
      });

      expect(datePickerInput).toHaveAttribute('value', '2022/29/09');
    });

    it('supports MMMM d, yyyy format', async () => {
      const defaultDate = new Date(2022, 10, 3);
      const selectDate = new Date(2022, 10, 21);
      const label = 'MMMM d, yyyy Date Picker';
      const { getAllByText, getByLabelText } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'MMMM d, yyyy',
          }}
        >
          <DatePicker labelText={label} defaultDate={defaultDate} />
        </I18nContext.Provider>
      );

      const datePickerInput = getByLabelText(label);
      const calendar = getByLabelText('Toggle Calendar Widget');

      expect(datePickerInput).toHaveAttribute('placeholder', 'mmmm d, yyyy');
      await userEvent.click(calendar);
      await userEvent.click(getAllByText(selectDate.getDate().toString())[0]);
      act(() => {
        datePickerInput.blur();
      });
      expect(datePickerInput).toHaveAttribute('value', 'November 21, 2022');
    });

    it('should move focus on the previous month button when maxDate is reached', async () => {
      const defaultDate = new Date(2019, 0, 17);
      const maxDate = new Date(2019, 2, 17);
      const { getByLabelText, getAllByText } = render(
        <DatePicker
          defaultDate={defaultDate}
          labelText={labelText}
          maxDate={maxDate}
        />
      );

      const prevMonthButton = getByLabelText(/Navigate back/i);
      const nextMonthButton = getByLabelText(/Navigate forward/i);

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      expect(getAllByText(/january/i)[0]).toBeInTheDocument();

      await userEvent.click(nextMonthButton);
      expect(getAllByText(/february/i)[0]).toBeInTheDocument();

      await userEvent.click(nextMonthButton);
      expect(getAllByText(/march/i)[0]).toBeInTheDocument();
      expect(nextMonthButton).toBeDisabled();
      expect(prevMonthButton).toHaveFocus();
    });

    it('should move focus on the next month button when minDate is reached', async () => {
      const defaultDate = new Date(2019, 2, 17);
      const minDate = new Date(2019, 0, 1);
      const { getByLabelText, getAllByText } = render(
        <DatePicker
          defaultDate={defaultDate}
          labelText={labelText}
          minDate={minDate}
        />
      );

      const prevMonthButton = getByLabelText(/Navigate back/i);
      const nextMonthButton = getByLabelText(/Navigate forward/i);

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));
      expect(getAllByText(/march/i)[0]).toBeInTheDocument();

      await userEvent.click(prevMonthButton);
      expect(getAllByText(/february/i)[0]).toBeInTheDocument();

      await userEvent.click(prevMonthButton);
      expect(getAllByText(/january/i)[0]).toBeInTheDocument();
      expect(prevMonthButton).toBeDisabled();
      expect(nextMonthButton).toHaveFocus();
    });
  });

  describe('Date Field Input', () => {
    it('should disable the segmented fields and use the disabled background', () => {
      const { getByLabelText, getByTestId } = render(
        <DatePicker disabled isDateFieldInput />
      );

      expect(getByTestId('date-field-input')).toHaveStyleRule(
        'background-color',
        transparentize(0.4, magma.colors.neutral200)
      );
      expect(getByTestId('month-input')).toBeDisabled();
      expect(getByTestId('day-input')).toBeDisabled();
      expect(getByTestId('year-input')).toBeDisabled();
      expect(getByLabelText('Toggle Calendar Widget')).toBeDisabled();
    });

    it('should render a helper message on the date picker input', () => {
      const { getAllByText } = render(
        <DatePicker isDateFieldInput helperMessage={helperMessage} />
      );

      expect(getAllByText(helperMessage)).not.toBeNull();
    });

    it('should render an error message on the date picker input', () => {
      const { getAllByText } = render(
        <DatePicker isDateFieldInput errorMessage={errorMessage} />
      );

      expect(getAllByText(errorMessage)).not.toBeNull();
    });

    it('should increment and decrement the date when date format is default', async () => {
      const user = userEvent.setup();
      const { getByTestId } = render(
        <DatePicker isDateFieldInput value={new Date(2025, 9, 22)} />
      );

      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      await user.click(monthInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(monthInput.value).toBe('11');
      });

      await user.click(dayInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(dayInput.value).toBe('23');
      });

      await user.click(yearInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(yearInput.value).toBe('2026');
      });

      await user.click(monthInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(monthInput.value).toBe('10');
      });

      await user.click(dayInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(dayInput.value).toBe('22');
      });

      await user.click(yearInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(yearInput.value).toBe('2025');
      });
    });

    it('should increment and decrement the date when date format is `MMMM d, yyyy`', async () => {
      const user = userEvent.setup();
      const { getByTestId } = render(
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'MMMM d, yyyy',
          }}
        >
          <DatePicker isDateFieldInput value={new Date(2025, 9, 22)} />
        </I18nContext.Provider>
      );

      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      await user.click(monthInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(monthInput.value).toBe('November');
      });

      await user.click(dayInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(dayInput.value).toBe('23');
      });

      await user.click(yearInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(yearInput.value).toBe('2026');
      });

      await user.click(monthInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(monthInput.value).toBe('October');
      });

      await user.click(dayInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(dayInput.value).toBe('22');
      });

      await user.click(yearInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(yearInput.value).toBe('2025');
      });
    });

    it('should show current values for today', async () => {
      const user = userEvent.setup();
      const { getByTestId } = render(<DatePicker isDateFieldInput />);

      const today = new Date();
      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      const monthValue =
        today.getMonth() + 1 < 10
          ? `0${today.getMonth() + 1}`
          : String(today.getMonth() + 1);
      const dayValue =
        today.getDate() < 10 ? `0${today.getDate()}` : String(today.getDate());

      await user.click(monthInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(monthInput.value).toBe(monthValue);
      });

      await user.click(dayInput);
      await user.keyboard('{ArrowDown}');
      await waitFor(() => {
        expect(dayInput.value).toBe(dayValue);
      });

      await user.click(yearInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(yearInput.value).toBe(String(today.getFullYear()));
      });
    });

    it('should render with a default date', () => {
      const defaultDate = new Date(2019, 0, 17);
      const { getByTestId } = render(
        <DatePicker defaultDate={defaultDate} isDateFieldInput />
      );

      expect(getByTestId('month-input')).toHaveValue('01');
      expect(getByTestId('day-input')).toHaveValue('17');
      expect(getByTestId('year-input')).toHaveValue('2019');
    });

    it('should render with a value', () => {
      const value = new Date(2018, 1, 21);
      const { getByTestId } = render(
        <DatePicker value={value} isDateFieldInput />
      );

      expect(getByTestId('month-input')).toHaveValue('02');
      expect(getByTestId('day-input')).toHaveValue('21');
      expect(getByTestId('year-input')).toHaveValue('2018');
    });

    it('should call onChange and onDateChange when date is changed', async () => {
      const user = userEvent.setup();
      const onChange = jest.fn();
      const onDateChange = jest.fn();

      const { getByTestId } = render(
        <DatePicker
          isDateFieldInput
          onChange={onChange}
          onDateChange={onDateChange}
        />
      );

      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      await user.click(monthInput);
      await user.keyboard('{ArrowDown}');

      expect(onDateChange).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();

      await user.click(dayInput);
      await user.keyboard('{ArrowDown}');

      expect(onDateChange).not.toHaveBeenCalled();
      expect(onChange).not.toHaveBeenCalled();

      await user.click(yearInput);
      await user.keyboard('{ArrowUp}');
      await waitFor(() => {
        expect(onDateChange).toHaveBeenCalled();
        expect(onChange).toHaveBeenCalled();
      });
    });

    it('should handle focus and blur events on DateFieldInput', async () => {
      const user = userEvent.setup();
      const onInputFocus = jest.fn();
      const onInputBlur = jest.fn();
      const { getByTestId } = render(
        <DatePicker
          isDateFieldInput
          onInputFocus={onInputFocus}
          onInputBlur={onInputBlur}
        />
      );

      const dateFieldInput = getByTestId('date-field-input');

      await user.click(dateFieldInput);
      expect(onInputFocus).toHaveBeenCalled();

      await user.tab();
      expect(onInputBlur).toHaveBeenCalled();
    });

    it('should render date with leading zero', async () => {
      const user = userEvent.setup();
      const { getByTestId } = render(<DatePicker isDateFieldInput />);

      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      await user.type(monthInput, '1');
      await user.type(dayInput, '5');
      await user.type(yearInput, '2');

      expect(monthInput).toHaveValue('01');
      expect(dayInput).toHaveValue('05');
      expect(yearInput).toHaveValue('0002');

      await user.type(yearInput, '0');
      expect(yearInput).toHaveValue('0020');

      await user.type(yearInput, '2');
      expect(yearInput).toHaveValue('0202');

      await user.type(yearInput, '6');
      expect(yearInput).toHaveValue('2026');
    });

    it('should render error message when user enters an invalid year and on blur', async () => {
      const user = userEvent.setup();
      const { getByTestId, getAllByText, queryByText } = render(
        <DatePicker isDateFieldInput />
      );

      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      await user.type(monthInput, '1');
      await user.type(dayInput, '15');
      await user.type(yearInput, '1800');

      expect(monthInput).toHaveDisplayValue('01');
      expect(dayInput).toHaveDisplayValue('15');
      expect(yearInput).toHaveDisplayValue('1800');
      expect(
        queryByText('Invalid date. Please enter a year between 1900 and 2099.')
      ).not.toBeInTheDocument();

      await user.tab();

      expect(
        getAllByText(
          'Invalid date. Please enter a year between 1900 and 2099.'
        )[0]
      ).toBeInTheDocument();
    });

    it('should render invalid year error message after showing custom error message', async () => {
      const user = userEvent.setup();
      const customErrorMessage = 'Please, enter a date';
      const { getByTestId, getAllByText, queryByText } = render(
        <DatePicker isDateFieldInput errorMessage={customErrorMessage} />
      );

      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      expect(getAllByText(customErrorMessage)[0]).toBeInTheDocument();

      await user.type(monthInput, '10');
      await user.type(dayInput, '22');
      await user.type(yearInput, '1861');

      expect(monthInput).toHaveDisplayValue('10');
      expect(dayInput).toHaveDisplayValue('22');
      expect(yearInput).toHaveDisplayValue('1861');

      expect(
        queryByText('Invalid date. Please enter a year between 1900 and 2099.')
      ).not.toBeInTheDocument();

      await user.tab();

      expect(
        getAllByText(
          'Invalid date. Please enter a year between 1900 and 2099.'
        )[0]
      ).toBeInTheDocument();
    });

    it('should clear invalid year error and aria-describedby after selecting a valid date from the calendar', async () => {
      const user = userEvent.setup();
      const {
        getByTestId,
        getByLabelText,
        queryByText,
        queryAllByText,
        getAllByText,
      } = render(<DatePicker isDateFieldInput labelText="Date" />);

      const monthInput = getByTestId('month-input');
      const dayInput = getByTestId('day-input');
      const yearInput = getByTestId('year-input');

      await user.type(monthInput, '04');
      await user.type(dayInput, '04');
      await user.type(yearInput, '0004');
      await user.tab();

      expect(
        queryAllByText(
          'Invalid date. Please enter a year between 1900 and 2099.'
        )[0]
      ).toBeInTheDocument();
      expect(monthInput).toHaveAttribute('aria-describedby');

      await user.click(getByLabelText('Toggle Calendar Widget'));

      const today = new Date();
      const dayButtons = getAllByText(today.getDate().toString());
      await user.click(dayButtons[0]);

      expect(
        queryByText('Invalid date. Please enter a year between 1900 and 2099.')
      ).not.toBeInTheDocument();

      expect(monthInput).not.toHaveAttribute('aria-describedby');
      expect(dayInput).not.toHaveAttribute('aria-describedby');
      expect(yearInput).not.toHaveAttribute('aria-describedby');
    });

    describe('Focus behavior', () => {
      it('should handle input focus behavior via tabbing', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(<DatePicker isDateFieldInput />);

        const monthInput = getByTestId('month-input');
        const dayInput = getByTestId('day-input');
        const yearInput = getByTestId('year-input');

        await user.tab();
        // Initial focus on first input
        expect(monthInput).toHaveFocus();

        await user.tab();
        expect(dayInput).toHaveFocus();

        await user.tab();
        expect(yearInput).toHaveFocus();

        await user.tab({ shift: true });
        expect(dayInput).toHaveFocus();

        await user.tab({ shift: true });
        expect(monthInput).toHaveFocus();
      });

      it('should handle focus behavior via arrows', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(<DatePicker isDateFieldInput />);

        const monthInput = getByTestId('month-input');
        const dayInput = getByTestId('day-input');
        const yearInput = getByTestId('year-input');

        await user.tab(); // Initial focus on first input
        expect(monthInput).toHaveFocus();

        await user.type(monthInput, '{arrowright}');
        expect(dayInput).toHaveFocus();

        await user.type(dayInput, '{arrowright}');
        expect(yearInput).toHaveFocus();

        await user.type(yearInput, '{arrowleft}');
        expect(dayInput).toHaveFocus();

        await user.type(dayInput, '{arrowleft}');
        expect(monthInput).toHaveFocus();

        await user.tab();
        expect(dayInput).toHaveFocus();

        await user.tab();
        expect(yearInput).toHaveFocus();
      });
    });

    describe('Date Field Input formats', () => {
      it('should support default `MM/dd/yyyy` format', () => {
        const { getByTestId } = render(
          <DatePicker isDateFieldInput value={new Date(2022, 6, 24)} />
        );

        expect(getByTestId('day-input').value).toEqual('24');
        expect(getByTestId('month-input').value).toEqual('07');
        expect(getByTestId('year-input').value).toEqual('2022');
      });

      it('should support dd/MM/yyyy format', () => {
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'dd/MM/yyyy',
            }}
          >
            <DatePicker isDateFieldInput value={new Date(2021, 5, 17)} />
          </I18nContext.Provider>
        );

        expect(getByTestId('day-input').value).toEqual('17');
        expect(getByTestId('month-input').value).toEqual('06');
        expect(getByTestId('year-input').value).toEqual('2021');
      });

      it('should support yyyy/MM/dd format', () => {
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'yyyy/MM/dd',
            }}
          >
            <DatePicker isDateFieldInput value={new Date(2020, 1, 15)} />
          </I18nContext.Provider>
        );

        expect(getByTestId('day-input').value).toEqual('15');
        expect(getByTestId('month-input').value).toEqual('02');
        expect(getByTestId('year-input').value).toEqual('2020');
      });

      it('should support yyyy/dd/MM format', () => {
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'yyyy/dd/MM',
            }}
          >
            <DatePicker isDateFieldInput value={new Date(2025, 9, 28)} />
          </I18nContext.Provider>
        );

        expect(getByTestId('day-input').value).toEqual('28');
        expect(getByTestId('month-input').value).toEqual('10');
        expect(getByTestId('year-input').value).toEqual('2025');
      });

      it('should support MMMM d, yyyy format', () => {
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'MMMM d, yyyy',
            }}
          >
            <DatePicker isDateFieldInput value={new Date(2025, 8, 22)} />
          </I18nContext.Provider>
        );

        expect(getByTestId('month-input').value).toEqual('September');
        expect(getByTestId('day-input').value).toEqual('22');
        expect(getByTestId('year-input').value).toEqual('2025');
      });

      it('should show January month when date format is MMMM d, yyyy and user type J', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'MMMM d, yyyy',
            }}
          >
            <DatePicker isDateFieldInput />
          </I18nContext.Provider>
        );

        const monthInput = getByTestId('month-input');

        await user.type(monthInput, 'J');

        await waitFor(() => {
          expect(monthInput.value).toBe('January');
        });
      });

      it('should show April month when date format is MMMM d, yyyy and user type 4', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'MMMM d, yyyy',
            }}
          >
            <DatePicker isDateFieldInput />
          </I18nContext.Provider>
        );

        const monthInput = getByTestId('month-input');

        await user.type(monthInput, '4');

        await waitFor(() => {
          expect(monthInput.value).toBe('April');
        });
      });

      it('should show October month when date format is MMMM d, yyyy and user type 10', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'MMMM d, yyyy',
            }}
          >
            <DatePicker isDateFieldInput />
          </I18nContext.Provider>
        );

        const monthInput = getByTestId('month-input');

        await user.type(monthInput, '1');

        await waitFor(() => {
          expect(monthInput.value).toBe('January');
        });

        await user.type(monthInput, '0');

        waitFor(() => {
          expect(monthInput.value).toBe('October');
        });
      });

      it('should show February month when date format is MMMM d, yyyy and user type `J` and after 2', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'MMMM d, yyyy',
            }}
          >
            <DatePicker isDateFieldInput />
          </I18nContext.Provider>
        );

        const monthInput = getByTestId('month-input');

        await user.type(monthInput, 'J');

        await waitFor(() => {
          expect(monthInput.value).toBe('January');
        });

        await user.type(monthInput, '2');
        await waitFor(() => {
          expect(monthInput.value).toBe('February');
        });
      });

      it('should not show any month when date format is MMMM d, yyyy and user type `P`', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'MMMM d, yyyy',
            }}
          >
            <DatePicker isDateFieldInput />
          </I18nContext.Provider>
        );

        const monthInput = getByTestId('month-input');

        await user.type(monthInput, 'P');

        await waitFor(() => {
          expect(monthInput.value).toBe('');
        });
      });

      it('should show `July` any month when date format is MMMM d, yyyy and user type `J` + `u` + `l`', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(
          <I18nContext.Provider
            value={{
              ...defaultI18n,
              dateFormat: 'MMMM d, yyyy',
            }}
          >
            <DatePicker isDateFieldInput />
          </I18nContext.Provider>
        );

        const monthInput = getByTestId('month-input');

        await user.type(monthInput, 'J');

        await waitFor(() => {
          expect(monthInput.value).toBe('January');
        });

        await user.type(monthInput, 'u');

        await waitFor(() => {
          expect(monthInput.value).toBe('June');
        });

        await user.type(monthInput, 'l');

        await waitFor(() => {
          expect(monthInput.value).toBe('July');
        });
      });
    });

    describe('Clearing the date', () => {
      it('should show clear button and clears fields', async () => {
        const user = userEvent.setup();
        const { getByTestId } = render(
          <DatePicker
            isDateFieldInput
            isClearable
            defaultDate={new Date(2025, 11, 25)}
          />
        );

        const monthInput = getByTestId('month-input');
        const dayInput = getByTestId('day-input');
        const yearInput = getByTestId('year-input');

        await waitFor(() => {
          expect(monthInput.value).toBe('12');
          expect(dayInput.value).toBe('25');
          expect(yearInput.value).toBe('2025');
        });

        const clearButton = getByTestId('clear-button');

        expect(clearButton).toBeInTheDocument();

        await user.click(clearButton);

        await waitFor(() => {
          expect(monthInput.value).toBe('');
          expect(dayInput.value).toBe('');
          expect(yearInput.value).toBe('');
          expect(monthInput).toHaveFocus();
        });
      });

      it('should call handleDateChange to parent when all fields are cleared with default format', async () => {
        const onDateChange = jest.fn();
        const user = userEvent.setup();

        const { getByTestId } = render(
          <DatePicker
            isDateFieldInput
            value={new Date(2025, 9, 22)}
            onDateChange={onDateChange}
          />
        );

        const monthInput = getByTestId('month-input');
        const dayInput = getByTestId('day-input');
        const yearInput = getByTestId('year-input');

        await waitFor(() => {
          expect(monthInput.value).toBe('10');
          expect(dayInput.value).toBe('22');
          expect(yearInput.value).toBe('2025');
        });

        await user.type(monthInput, '{backspace}');

        await waitFor(() => {
          expect(monthInput.value).toBe('');
        });

        await user.type(dayInput, '{backspace}');

        await waitFor(() => {
          expect(dayInput.value).toBe('');
        });

        await user.type(yearInput, '{backspace}');

        await waitFor(() => {
          expect(yearInput.value).toBe('');
        });

        await waitFor(() => {
          expect(onDateChange).toHaveBeenCalledWith(null, null);
        });
      });
    });
  });
});
