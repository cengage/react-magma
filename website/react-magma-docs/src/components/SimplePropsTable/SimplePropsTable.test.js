import React from 'react';

import { render, screen } from '@testing-library/react';

import { SimplePropsTable } from '.';

const propertyValues = {
  selectedItem: {
    description: 'The accepted selection',
    type: { name: 'Item | null' },
    defaultValue: 'null',
  },
};

it('preserves the existing props labels and default value', () => {
  render(<SimplePropsTable propertyValues={propertyValues} />);

  expect(screen.getByText('Description')).toBeInTheDocument();
  expect(screen.getByText('Type')).toBeInTheDocument();
  expect(screen.getByText('Default')).toBeInTheDocument();
  expect(screen.getByText('null')).toBeInTheDocument();
});

it('renders reference labels and JSX content without an irrelevant default', () => {
  render(
    <SimplePropsTable
      propertyValues={{
        onSelectedItemChange: {
          description: 'Receives the accepted item',
          type: { name: <code>downshift.combobox.onSelectedItemChange</code> },
        },
      }}
      descriptionLabel="Migration detail"
      typeLabel="Recommended v9 contract"
      showDefault={false}
    />
  );

  expect(screen.getByText('Migration detail')).toBeInTheDocument();
  expect(screen.getByText('Recommended v9 contract')).toBeInTheDocument();
  expect(
    screen.getByText('downshift.combobox.onSelectedItemChange').tagName
  ).toBe('CODE');
  expect(screen.queryByText('Default')).not.toBeInTheDocument();
});
