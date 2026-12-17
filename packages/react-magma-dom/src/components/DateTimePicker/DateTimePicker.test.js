import React from 'react';

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { I18nContext } from '../../i18n';
import { defaultI18n } from '../../i18n/default';
import { magma } from '../../theme/magma';

import { DateTimePicker } from '.';

describe('DateTimePicker', () => {
  it('should close the disabled calendar without changing the date or time and allow selection after enabling', async () => {
    const onChange = jest.fn();
    const onDateChange = jest.fn();
    const onTimeChange = jest.fn();
    const props = {
      defaultValue: new Date(2026, 10, 12, 14, 30),
      labelText: 'Date and time',
      onChange,
      onDateChange,
      onTimeChange,
    };
    const { getByLabelText, getByRole, queryByRole, rerender } = render(
      <DateTimePicker {...props} />
    );

    onTimeChange.mockClear();
    await userEvent.click(getByLabelText('Toggle Calendar Widget'));
    expect(getByRole('dialog')).toBeVisible();

    rerender(<DateTimePicker {...props} disabled />);

    expect(queryByRole('dialog')).not.toBeInTheDocument();
    expect(getByLabelText('Date and time')).toHaveValue('11/12/2026 2:30 PM');
    expect(onChange).not.toHaveBeenCalled();
    expect(onDateChange).not.toHaveBeenCalled();
    expect(onTimeChange).not.toHaveBeenCalled();

    rerender(<DateTimePicker {...props} />);

    expect(queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(getByLabelText('Toggle Calendar Widget'));
    await userEvent.click(
      getByRole('button', { name: 'Monday, November 16th 2026' })
    );

    expect(getByLabelText('Date and time')).toHaveValue('11/16/2026 2:30 PM');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onDateChange).toHaveBeenCalledTimes(1);
    expect(onTimeChange).not.toHaveBeenCalled();
    await userEvent.click(getByRole('button', { name: 'Done' }));
    expect(queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('should find element by testId', () => {
    const testId = 'test-id';
    const { getByTestId } = render(
      <DateTimePicker labelText="Date Time Picker Label" testId={testId} />
    );

    expect(getByTestId(testId)).toBeInTheDocument();
  });

  it('should render an input with correct placeholder', () => {
    const { getByPlaceholderText } = render(
      <DateTimePicker labelText="Date Time Picker Label" />
    );

    expect(getByPlaceholderText('mm/dd/yyyy hh:mm AM')).toBeInTheDocument();
  });

  it('should render with the default label text', () => {
    const { getByLabelText } = render(
      <DateTimePicker labelText="Date Time Picker Label" />
    );

    expect(getByLabelText('Date Time Picker Label')).toBeInTheDocument();
  });

  describe('Default Date and Time', () => {
    it('should render with a default date and time', () => {
      const defaultValue = new Date('January 17, 2019 10:30 AM');
      const { getByDisplayValue } = render(
        <DateTimePicker
          defaultValue={defaultValue}
          labelText="Date Time Picker Label"
        />
      );

      expect(getByDisplayValue('01/17/2019 10:30 AM')).toBeInTheDocument();
    });

    it('should format time correctly from defaultValue', () => {
      const defaultValue = new Date('2024-03-15 14:45:00');
      const { getByDisplayValue } = render(
        <DateTimePicker
          defaultValue={defaultValue}
          labelText="Date Time Picker Label"
        />
      );

      expect(getByDisplayValue('03/15/2024 2:45 PM')).toBeInTheDocument();
    });

    it('should show empty time when no default date is provided', () => {
      const { getByPlaceholderText } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      expect(getByPlaceholderText('mm/dd/yyyy hh:mm AM')).toHaveAttribute(
        'value',
        ''
      );
    });
  });

  describe('Value Prop', () => {
    it('should set the value to the date and time in the value prop', () => {
      const defaultValue = new Date('January 17, 2019 09:15 AM');
      const valueDate = new Date('January 23, 2019 14:45:00');

      const { getByDisplayValue } = render(
        <DateTimePicker
          defaultValue={defaultValue}
          labelText="Date Time Picker Label"
          value={valueDate}
        />
      );

      expect(getByDisplayValue('01/23/2019 2:45 PM')).toBeInTheDocument();
    });

    it('should prioritize value over defaultValue', () => {
      const defaultValue = new Date('2020-01-01 10:00:00');
      const valueDate = new Date('2020-12-25 15:30:00');

      const { getByDisplayValue } = render(
        <DateTimePicker
          defaultValue={defaultValue}
          value={valueDate}
          labelText="Date Time Picker Label"
        />
      );

      expect(getByDisplayValue('12/25/2020 3:30 PM')).toBeInTheDocument();
    });
  });

  describe('Timezone', () => {
    it('should render it correctly', async () => {
      const date = new Date('2020-01-15T12:00:00Z');
      const timezone = 'America/New_York';
      const timezoneAbbr = 'EST';

      const { getByText, getByPlaceholderText, getByLabelText } = render(
        <DateTimePicker value={date} timezone={timezone} />
      );

      expect(getByText(timezoneAbbr)).toBeInTheDocument();
      expect(getByText(timezoneAbbr)).not.toBeVisible();

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      expect(input.value).toContain(timezoneAbbr);

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(getByText(timezoneAbbr)).toBeVisible();
    });

    it('should render with correct abbreviature', async () => {
      const date = new Date();
      const timezone = 'Asia/Tokyo';
      const timezoneAbbr = 'GMT+9';

      const { getByText, getByPlaceholderText, getByLabelText } = render(
        <DateTimePicker value={date} timezone={timezone} />
      );

      expect(getByText(timezoneAbbr)).toBeInTheDocument();
      expect(getByText(timezoneAbbr)).not.toBeVisible();

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      expect(input.value).toContain(timezoneAbbr);

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(getByText(timezoneAbbr)).toBeVisible();
    });

    it('should not render anything if timezone is incorrect', async () => {
      const date = new Date();
      const timezone = 'XYZ';

      const { getByText, getByPlaceholderText } = render(
        <DateTimePicker value={date} timezone={timezone} />
      );

      expect(() => getByText(timezone)).toThrow();

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      expect(input.value).not.toContain(timezone);
    });
  });

  describe('Clearable functionality', () => {
    it('should render a clear button when isClearable is true and there is a value', () => {
      const valueDate = new Date('January 23, 2019 10:30 AM');
      const { getByTestId } = render(
        <DateTimePicker
          value={valueDate}
          isClearable
          labelText="Date Time Picker Label"
        />
      );

      expect(getByTestId('clear-button')).toBeInTheDocument();
    });

    it('should clear both date and time when clear button is clicked', async () => {
      const valueDate = new Date('2024-03-15 14:30:00');
      const { getByTestId, getByPlaceholderText } = render(
        <DateTimePicker
          value={valueDate}
          isClearable
          labelText="Date Time Picker Label"
        />
      );

      await userEvent.click(getByTestId('clear-button'));

      expect(getByPlaceholderText('mm/dd/yyyy hh:mm AM')).toHaveAttribute(
        'value',
        ''
      );
    });
  });

  describe('Calendar Integration', () => {
    it('should open calendar when toggle button is clicked', () => {
      const { getByLabelText, getByTestId } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(getByTestId('calendarMonthContainer')).toBeInTheDocument();
    });

    it('should show TimePicker in the calendar popup', () => {
      const { getByLabelText, getByText } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(getByText('Time')).toBeInTheDocument();
    });

    it('should show Done button in the calendar popup', () => {
      const { getByLabelText, getByText } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const doneButton = getByText('Done').closest('button');

      expect(doneButton).toBeInTheDocument();
      expect(doneButton).toHaveAttribute('color', 'secondary');
    });

    it('should close calendar when Done button is clicked', async () => {
      const { getByLabelText, getByText, queryByTestId } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(queryByTestId('calendarMonthContainer')).toBeInTheDocument();
      await waitFor(() => {
        expect(queryByTestId('calendarMonthContainer')).toBeVisible();
      });

      await userEvent.click(getByText('Done'));

      expect(queryByTestId('calendarMonthContainer')).not.toBeVisible();
    });
  });

  describe('Time Input Functionality', () => {
    it('should handle time change from TimePicker', async () => {
      const onTimeChange = jest.fn();
      const { getByLabelText, getByTestId } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onTimeChange={onTimeChange}
        />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const hoursInput = getByTestId('hoursTimeInput');

      await userEvent.type(hoursInput, '9');

      expect(onTimeChange).toHaveBeenCalledWith('09:00 AM');
    });

    it('should show time in input when time is selected', async () => {
      const { getByLabelText, getByTestId, getByDisplayValue } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const hoursInput = getByTestId('hoursTimeInput');
      const minutesInput = getByTestId('minutesTimeInput');

      await userEvent.type(hoursInput, '10');
      await userEvent.type(minutesInput, '30');

      await userEvent.click(getByTestId('calendarMonthContainer'));

      expect(getByDisplayValue('10:30 AM')).toBeInTheDocument();
    }, 10000);
  });

  describe('Input Change Handling', () => {
    it('should parse time from manual input', async () => {
      const { getByPlaceholderText } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      // Clear the input first then type the value
      await userEvent.clear(input);
      await userEvent.type(input, '03/15/2030 2:30 PM');

      expect(input).toHaveAttribute('value', '03/15/2030 2:30 PM');
    });

    it('should handle time extraction from input value', async () => {
      const { getByPlaceholderText } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      await userEvent.type(input, '12/25/2024 11:45 PM');

      expect(input).toHaveAttribute('value', '12/25/2024 11:45 PM');
    });

    it('should preserve previous time when only date is entered', async () => {
      const today = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
      });

      const { getByPlaceholderText, getByLabelText, getByTestId } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const hoursInput = getByTestId('hoursTimeInput');

      await userEvent.type(hoursInput, '9');
      await userEvent.click(getByTestId('calendarMonthContainer'));

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      expect(input).toHaveAttribute('value', `${today} 09:00 AM`);
    });

    it('should clear time when input is completely cleared', () => {
      const defaultValue = new Date('2024-03-15 14:30:00');
      const { getByDisplayValue } = render(
        <DateTimePicker
          defaultValue={defaultValue}
          labelText="Date Time Picker Label"
        />
      );

      const input = getByDisplayValue('03/15/2024 2:30 PM');

      userEvent.clear(input);

      expect(input).toHaveAttribute('value', '');
    });
  });

  describe('Date Change Events', () => {
    it('should call onDateChange when date is changed', async () => {
      const onDateChange = jest.fn();
      const { getByLabelText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onDateChange={onDateChange}
          defaultValue={new Date('2024-03-15')}
        />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const dayButton = screen.getByText('15');

      await userEvent.click(dayButton);

      expect(onDateChange).toHaveBeenCalled();
    });

    it('should call onChange when date changes', async () => {
      const onChange = jest.fn();
      const { getByLabelText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onChange={onChange}
        />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const dayButton = screen.getByText('15');

      await userEvent.click(dayButton);

      expect(onChange).toHaveBeenCalled();
    });
  });

  describe('Min/Max Date Validation', () => {
    it('should respect minDate when provided', async () => {
      const minDate = new Date('2024-01-01');

      const {
        getByTestId,
        getAllByText,
        getByPlaceholderText,
        getByLabelText,
      } = render(
        <DateTimePicker labelText="Date Time Picker Label" minDate={minDate} />
      );

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      await userEvent.type(input, '12/31/2023');

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const calendar = getByTestId('calendarMonthContainer');
      const disabledDay = getAllByText('31')[0];

      expect(calendar).toBeVisible();
      expect(getAllByText('31')[0]).toBeVisible();
      expect(getAllByText('31')[0]).toHaveAttribute('aria-disabled', 'true');
    });

    it('should respect maxDate when provided', async () => {
      const maxDate = new Date('2024-12-31');

      const { getByTestId, getByText, getByPlaceholderText, getByLabelText } =
        render(
          <DateTimePicker
            labelText="Date Time Picker Label"
            maxDate={maxDate}
          />
        );

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      await userEvent.type(input, '12/31/2025');

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const calendar = getByTestId('calendarMonthContainer');

      expect(calendar).toBeVisible();
      expect(getByText('31')).toBeVisible();
      expect(getByText('31')).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('Error and Helper Messages', () => {
    it('should render error message when provided', () => {
      const errorMessage = 'This field is required';
      const { getAllByText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          errorMessage={errorMessage}
        />
      );

      expect(getAllByText(errorMessage)[0]).toBeInTheDocument();
    });

    it('should render helper message when provided', () => {
      const helperMessage = 'Please select a date and time';
      const { getAllByText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          helperMessage={helperMessage}
        />
      );

      expect(getAllByText(helperMessage)[0]).toBeInTheDocument();
    });
  });

  describe('Required Field', () => {
    it('should render as required when required prop is true', () => {
      const { getByPlaceholderText } = render(
        <DateTimePicker labelText="Date Time Picker Label" required />
      );

      expect(getByPlaceholderText('mm/dd/yyyy hh:mm AM')).toBeRequired();
    });
  });

  describe('Inverse Styling', () => {
    it('should apply inverse styling when isInverse is true', () => {
      const { getByLabelText, getByTestId } = render(
        <DateTimePicker labelText="Date Time Picker Label" isInverse />
      );

      userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(getByTestId('date-time-picker-time-section')).toHaveStyle({
        borderBlock: `1px solid ${magma.colors.neutral800}`,
      });
      expect(getByTestId('date-time-picker-done-footer')).toHaveStyle({
        backgroundColor: magma.colors.neutral1100,
      });
    });

    it('should apply normal styling when isInverse is false', () => {
      const { getByLabelText, getByTestId } = render(
        <DateTimePicker labelText="Date Time Picker Label" isInverse={false} />
      );

      userEvent.click(getByLabelText('Toggle Calendar Widget'));

      expect(getByTestId('date-time-picker-time-section')).toHaveStyle({
        borderBlock: `1px solid ${magma.colors.neutral200}`,
      });
      expect(getByTestId('date-time-picker-done-footer')).toHaveStyle({
        backgroundColor: magma.colors.neutral100,
      });
    });
  });

  describe('Focus Events', () => {
    it('should call onInputFocus when input receives focus', () => {
      const onInputFocus = jest.fn();
      const { getByPlaceholderText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onInputFocus={onInputFocus}
        />
      );

      getByPlaceholderText('mm/dd/yyyy hh:mm AM').focus();

      expect(onInputFocus).toHaveBeenCalled();
    });

    it('should call onInputBlur when input loses focus', () => {
      const onInputBlur = jest.fn();
      const { getByPlaceholderText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onInputBlur={onInputBlur}
        />
      );

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      input.focus();
      input.blur();

      expect(onInputBlur).toHaveBeenCalled();
    });

    it('should call onInputChange when input value changes', async () => {
      const onInputChange = jest.fn();
      const { getByPlaceholderText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onInputChange={onInputChange}
        />
      );

      await userEvent.type(
        getByPlaceholderText('mm/dd/yyyy hh:mm AM'),
        '03/15/2024 10:30 AM'
      );

      expect(onInputChange).toHaveBeenCalled();
    });
  });

  describe('Keyboard Navigation', () => {
    it('should allow keyboard navigation in time picker', async () => {
      const { getByLabelText, getByTestId } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const hoursInput = getByTestId('hoursTimeInput');
      const minutesInput = getByTestId('minutesTimeInput');

      hoursInput.focus();

      await userEvent.type(hoursInput, '{arrowright}');

      expect(minutesInput).toHaveFocus();
    });

    it('should handle backspace in time inputs', async () => {
      const { getByLabelText, getByTestId } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          value={new Date('2024-03-15 10:30:00')}
        />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const hoursInput = getByTestId('hoursTimeInput');

      await userEvent.type(hoursInput, '{backspace}');

      hoursInput.blur();

      expect(hoursInput).toHaveAttribute('value', '');
    });
  });

  describe('Edge Cases', () => {
    it('should not crash when typing an invalid date with correct format (e.g. 05/35/2026)', async () => {
      const { getByPlaceholderText } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      await expect(userEvent.type(input, '05/35/2026')).resolves.not.toThrow();

      expect(input).toBeInTheDocument();
    });

    it('should not call onDateChange when an invalid date is typed', async () => {
      const onDateChange = jest.fn();
      const { getByPlaceholderText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onDateChange={onDateChange}
        />
      );

      const input = getByPlaceholderText('mm/dd/yyyy hh:mm AM');

      await userEvent.type(input, '05/35/2026');

      expect(onDateChange).not.toHaveBeenCalled();
    });

    it('should handle null/undefined values gracefully', () => {
      const { getByPlaceholderText } = render(
        <DateTimePicker labelText="Date Time Picker Label" value={null} />
      );

      expect(getByPlaceholderText('mm/dd/yyyy hh:mm AM')).toHaveAttribute(
        'value',
        ''
      );
    });

    it('should update when value prop changes externally', () => {
      const { getByDisplayValue, rerender } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          value={new Date('2024-03-15 10:30:00')}
        />
      );

      expect(getByDisplayValue('03/15/2024 10:30 AM')).toBeInTheDocument();

      rerender(
        <DateTimePicker
          labelText="Date Time Picker Label"
          value={new Date('2024-03-20 14:45:00')}
        />
      );

      expect(getByDisplayValue('03/20/2024 2:45 PM')).toBeInTheDocument();
    });

    it('should clear state when value changes to null', () => {
      const { getByDisplayValue, getByPlaceholderText, rerender } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          value={new Date('2024-03-15 10:30:00')}
        />
      );

      expect(getByDisplayValue('03/15/2024 10:30 AM')).toBeInTheDocument();

      rerender(
        <DateTimePicker labelText="Date Time Picker Label" value={null} />
      );

      expect(getByPlaceholderText('mm/dd/yyyy hh:mm AM')).toHaveAttribute(
        'value',
        ''
      );
    });
  });

  describe('Custom Styling', () => {
    it('should apply custom input styles', () => {
      const customStyle = { backgroundColor: 'red' };
      const { getByPlaceholderText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          inputStyle={customStyle}
        />
      );

      expect(getByPlaceholderText('mm/dd/yyyy hh:mm AM')).toHaveStyle(
        customStyle
      );
    });

    it('should apply custom label styles', () => {
      const customStyle = { color: 'blue' };
      const { getByText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          labelStyle={customStyle}
        />
      );

      expect(getByText('Date Time Picker Label')).toHaveStyle(customStyle);
    });

    it('should apply custom message styles', () => {
      const customStyle = { fontSize: '14px' };
      const helperMessage = 'Helper text';
      const { getAllByText } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          helperMessage={helperMessage}
          messageStyle={customStyle}
        />
      );

      expect(getAllByText(helperMessage)[0].parentElement).toHaveStyle(
        customStyle
      );
    });
  });

  describe('Integration Tests', () => {
    it('should work with both date selection and time input', async () => {
      const onChange = jest.fn();
      const onDateChange = jest.fn();
      const onTimeChange = jest.fn();

      const { getByLabelText, getByTestId } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          onChange={onChange}
          onDateChange={onDateChange}
          onTimeChange={onTimeChange}
        />
      );

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const hoursInput = getByTestId('hoursTimeInput');
      const minutesInput = getByTestId('minutesTimeInput');

      await userEvent.type(hoursInput, '10');
      await userEvent.type(minutesInput, '30');

      const dayButton = screen.queryByText('15');
      await userEvent.click(dayButton);

      await userEvent.click(screen.getByText('Done'));

      expect(onTimeChange).toHaveBeenCalled();
      expect(onChange).toHaveBeenCalled();
    });

    it('should maintain time when date is changed', async () => {
      const { getByLabelText, getByTestId, getByDisplayValue } = render(
        <DateTimePicker
          labelText="Date Time Picker Label"
          defaultValue={new Date('2024-03-15 10:30:00')}
        />
      );

      const input = getByDisplayValue('03/15/2024 10:30 AM');

      expect(input).toBeInTheDocument();

      await userEvent.click(getByLabelText('Toggle Calendar Widget'));

      const hoursInput = getByTestId('hoursTimeInput');

      await userEvent.type(hoursInput, '2');
      await userEvent.click(screen.getByText('Done'));

      expect(input).toHaveValue('03/15/2024 02:30 AM');
    });
  });

  describe('I18n Support', () => {
    it('should use default i18n values', () => {
      const { getByLabelText } = render(
        <DateTimePicker labelText="Date Time Picker Label" />
      );

      expect(getByLabelText('Date Time Picker Label')).toHaveAttribute(
        'placeholder',
        'mm/dd/yyyy hh:mm AM'
      );
    });

    it('should work with custom i18n context', () => {
      const customI18n = {
        ...defaultI18n,
        dateFormat: 'dd/MM/yyyy',
      };

      const { getByDisplayValue } = render(
        <I18nContext.Provider value={customI18n}>
          <DateTimePicker
            labelText="Date Time Picker Label"
            value={new Date('2024-03-15 10:30:00')}
          />
        </I18nContext.Provider>
      );

      expect(getByDisplayValue('15/03/2024 10:30 AM')).toBeInTheDocument();
    });
  });
});
