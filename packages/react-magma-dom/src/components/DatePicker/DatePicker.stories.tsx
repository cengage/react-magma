import React from 'react';

import { Meta } from '@storybook/react/types-6-0';
import { format, isValid } from 'date-fns';

import { getDateFromString, inDateRange } from './utils';
import { I18nContext } from '../../i18n';
import { defaultI18n } from '../../i18n/default';
import { magma } from '../../theme/magma';
import { Button, ButtonType } from '../Button';
import { ButtonGroup } from '../ButtonGroup';
import { LabelPosition } from '../Label';
import { Modal } from '../Modal';

import { DatePicker } from '.';

const today: Date = new Date();

export default {
  component: DatePicker,
  title: 'DatePicker',
  argTypes: {
    minDate: {
      control: {
        type: 'date',
      },
    },
    maxDate: {
      control: {
        type: 'date',
      },
    },
    isClearable: {
      control: {
        type: 'boolean',
      },
    },
    labelPosition: {
      control: {
        type: 'select',
        options: LabelPosition,
      },
    },
    labelWidth: {
      control: {
        type: 'number',
      },
    },
    isDateFieldInput: {
      control: {
        type: 'boolean',
      },
    },
  },
} as Meta;

export const Default = {
  render: args => {
    return (
      <DatePicker
        minDate={
          new Date(today.getFullYear(), today.getMonth(), today.getDate())
        }
        {...args}
      />
    );
  },

  args: {
    labelText: 'Date',
    errorMessage: '',
    helperMessage: '',
  },
};

export const DisabledWhileOpen = {
  render: function DisabledWhileOpenExample({
    isDateFieldInput,
  }: {
    isDateFieldInput: boolean;
  }) {
    const [disabled, setDisabled] = React.useState(false);
    const [disableScheduled, setDisableScheduled] = React.useState(false);
    const [chosenDate, setChosenDate] = React.useState<Date | null>(
      new Date(2026, 10, 12)
    );
    const [selectionChanges, setSelectionChanges] = React.useState(0);

    React.useEffect(() => {
      if (!disableScheduled) return;

      const timeout = setTimeout(() => {
        setDisabled(true);
        setDisableScheduled(false);
      }, 3000);

      return () => clearTimeout(timeout);
    }, [disableScheduled]);

    let status = 'Field is enabled.';

    if (disableScheduled) {
      status = 'Disabling in 3 seconds. Open the calendar now.';
    } else if (disabled) {
      status = 'Field is disabled.';
    }

    return (
      <>
        <p>
          Click &quot;Disable in 3 seconds&quot;, then open the calendar. When
          disabled, the calendar should close without changing the date or
          selection change count. Enable the field and open the calendar again
          to select another date.
        </p>
        <ButtonGroup>
          <Button
            type={ButtonType.button}
            disabled={disabled || disableScheduled}
            onClick={() => setDisableScheduled(true)}
          >
            Disable in 3 seconds
          </Button>
          <Button
            type={ButtonType.button}
            disabled={!disabled && !disableScheduled}
            onClick={() => {
              setDisableScheduled(false);
              setDisabled(false);
            }}
          >
            Enable
          </Button>
        </ButtonGroup>
        <p role="status">{status}</p>
        <p>
          Selected date:{' '}
          {chosenDate ? format(chosenDate, 'MM/dd/yyyy') : 'none'}
        </p>
        <p>Selection changes: {selectionChanges}</p>
        <DatePicker
          labelText="Date"
          disabled={disabled}
          isDateFieldInput={isDateFieldInput}
          value={chosenDate}
          onDateChange={date => {
            setChosenDate(date);
            setSelectionChanges(count => count + 1);
          }}
        />
      </>
    );
  },
  args: {
    isDateFieldInput: false,
  },
  parameters: { controls: { include: ['isDateFieldInput'] } },
};

export const NonDefaultFormats = {
  render: args => {
    return (
      <>
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'dd/MM/yyyy',
          }}
        >
          <DatePicker labelText="Date format: dd/MM/yyyy" {...args} />
        </I18nContext.Provider>
        <br />
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'yyyy/MM/dd',
          }}
        >
          <DatePicker labelText="Date format: yyyy/MM/dd" {...args} />
        </I18nContext.Provider>
        <br />
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'yyyy/dd/MM',
          }}
        >
          <DatePicker labelText="Date format: yyyy/dd/MM" {...args} />
        </I18nContext.Provider>
        <br />
        <I18nContext.Provider
          value={{
            ...defaultI18n,
            dateFormat: 'MMMM d, yyyy',
          }}
        >
          <DatePicker labelText="Date format: MMMM d, yyyy" {...args} />
        </I18nContext.Provider>
      </>
    );
  },
  args: {
    ...Default.args,
  },
};

export const Inverse = {
  render: args => {
    return (
      <div style={{ background: magma.colors.neutral1100, padding: '0 12px' }}>
        <br />
        <DatePicker {...args} />
        <br />
      </div>
    );
  },

  args: {
    ...Default.args,
    isInverse: true,
  },
};

export const ClearingTheDate = {
  render: args => {
    const [chosenDate, setChosenDate] = React.useState<Date | undefined>(
      undefined
    );

    function handleDateChange(newChosenDate: Date) {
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
  },
};

export const Events = {
  render: args => {
    const [chosenDate, setChosenDate] = React.useState<Date | undefined>(
      undefined
    );
    const [changedValue, setChangedValue] = React.useState<string | Date>('');

    function handleChange(
      value: string | Date,
      _event: React.EventChangeHandler
    ) {
      setChangedValue(value);
    }

    function handleDateChange(newChosenDate: Date) {
      setChosenDate(newChosenDate);
    }

    function hasErrorMessage() {
      const convertedMinDate = getDateFromString(args.minDate);
      const convertedMaxDate = getDateFromString(args.maxDate);

      if (!chosenDate) {
        return;
      } else if (!inDateRange(chosenDate, convertedMinDate, convertedMaxDate)) {
        return `Please enter a date within the range ${args.minDate} - ${args.maxDate}`;
      } else if (!isValid(chosenDate)) {
        return 'Please enter a valid date';
      }

      return;
    }

    return (
      <>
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
        <p>
          <strong>Changed Value: </strong>
          {changedValue && (
            <span>
              {changedValue instanceof Date
                ? changedValue.toLocaleDateString()
                : changedValue}
            </span>
          )}
        </p>
        <DatePicker
          {...args}
          defaultDate={new Date(2025, 8, 22)}
          onDateChange={handleDateChange}
          onChange={handleChange}
          errorMessage={hasErrorMessage()}
        />
      </>
    );
  },

  args: {
    ...Default.args,
  },
};

export const DateFieldDefault = {
  render: args => {
    const [chosenDate, setChosenDate] = React.useState<Date | undefined>(
      undefined
    );
    const [changedValue, setChangedValue] = React.useState<string | Date>('');

    function handleChange(
      value: string | Date,
      _event: React.EventChangeHandler
    ) {
      setChangedValue(value);
    }

    function handleDateChange(newChosenDate: Date) {
      setChosenDate(newChosenDate);
    }

    function hasErrorMessage() {
      const convertedMinDate = getDateFromString(args.minDate);
      const convertedMaxDate = getDateFromString(args.maxDate);

      if (!chosenDate) {
        return;
      } else if (!inDateRange(chosenDate, convertedMinDate, convertedMaxDate)) {
        return `Please enter a date within the range ${args.minDate} - ${args.maxDate}`;
      } else if (!isValid(chosenDate)) {
        return 'Please enter a valid date';
      }

      return;
    }

    return (
      <>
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
        <p>
          <strong>Changed Value: </strong>
          {changedValue && (
            <span>
              {changedValue instanceof Date
                ? changedValue.toLocaleDateString()
                : changedValue}
            </span>
          )}
        </p>
        <DatePicker
          {...args}
          isDateFieldInput
          onDateChange={handleDateChange}
          onChange={handleChange}
          errorMessage={hasErrorMessage()}
        />
      </>
    );
  },

  args: {
    ...Default.args,
  },
};

export const InsideModal = {
  render: args => {
    const [modalOpen, setModalOpen] = React.useState(false);
    const [chosenDate, setChosenDate] = React.useState<Date | undefined>();

    return (
      <>
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          header="DatePicker inside Modal"
        >
          <DatePicker
            {...args}
            labelText="Date"
            onDateChange={d => setChosenDate(d)}
            value={chosenDate}
            isClearable
          />
          {chosenDate && (
            <p>
              <strong>Chosen date:</strong> {chosenDate.toLocaleDateString()}
            </p>
          )}
        </Modal>
      </>
    );
  },

  args: {
    ...Default.args,
  },
};
