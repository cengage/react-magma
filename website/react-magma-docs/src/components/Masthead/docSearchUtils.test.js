import {
  getDocSearchIndices,
  getDocSearchNavigationUrl,
} from './docSearchUtils';

describe('DocSearch configuration', () => {
  it('limits searches to the current documentation version', () => {
    expect(getDocSearchIndices('7.1.0')).toEqual([
      {
        name: 'Magma Documentation Site',
        searchParameters: {
          facetFilters: ['version:7.1.0'],
        },
      },
    ]);
  });

  it('keeps versioned DocSearch links on the local documentation site', () => {
    const location = {
      hostname: 'localhost',
      origin: 'http://localhost:8000',
    };

    expect(
      getDocSearchNavigationUrl(
        'https://react-magma.cengage.com/version/7.1.0/api/button/#usage',
        location
      )
    ).toBe('http://localhost:8000/api/button/#usage');
  });

  it('leaves production DocSearch links unchanged', () => {
    const itemUrl = 'https://react-magma.cengage.com/version/7.1.0/api/button/';

    expect(
      getDocSearchNavigationUrl(itemUrl, {
        hostname: 'react-magma.cengage.com',
        origin: 'https://react-magma.cengage.com',
      })
    ).toBe(itemUrl);
  });
});
