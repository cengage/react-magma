import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';

import { Preview } from './preview';

jest.mock('@react-magma/charts', () => ({ __esModule: true }));
jest.mock('@react-magma/dropzone', () => ({ __esModule: true, default: {} }));

it('supports the uuid import used by custom-item examples when a callback runs', async () => {
  render(
    <Preview
      code={`
        import React from 'react';
        import { v4 as uuidv4 } from 'uuid';

        export function Example() {
          const [id, setId] = React.useState('');

          return (
            <>
              <button onClick={() => setId(uuidv4())}>Create id</button>
              <output aria-label="Created id">{id}</output>
            </>
          );
        }
      `}
    />
  );

  fireEvent.click(await screen.findByRole('button', { name: 'Create id' }));

  expect(screen.getByLabelText('Created id')).toHaveTextContent(
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
  );
});
